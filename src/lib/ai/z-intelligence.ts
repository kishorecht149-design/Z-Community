import type { EcosystemDatabase } from '@/lib/data/ecosystem-store';
import type { CoreTeamMember, Order } from '@/types/ecosystem';

export interface AssignmentCandidate {
  member: CoreTeamMember;
  score: number;
  reasons: string[];
}

export function recommendCoreMemberForOrder(
  db: EcosystemDatabase,
  order: Order
): AssignmentCandidate[] {
  const orderText = order.items
    .map((i) => `${i.product_name} ${i.sku}`)
    .join(' ')
    .toLowerCase();

  const candidates = db.team_members
    .filter((m) => m.is_active)
    .map((member) => {
      const reasons: string[] = [];
      let score = 0;

      // 1. Skill match against ordered components
      const matchedSkills = member.skills.filter((skill) => {
        const s = skill.toLowerCase();
        return (
          orderText.includes(s) ||
          (s.includes('stm32') && orderText.includes('stm32')) ||
          (s.includes('lora') && orderText.includes('sx1262')) ||
          (s.includes('esp32') && orderText.includes('esp32')) ||
          (s.includes('imu') && orderText.includes('icm-42688')) ||
          (s.includes('buck') && orderText.includes('buck')) ||
          (s.includes('fpga') && orderText.includes('ice40')) ||
          (s.includes('aoi') && orderText.includes('custom'))
        );
      });

      if (matchedSkills.length > 0) {
        score += Math.min(40, matchedSkills.length * 18);
        reasons.push(`Skill match: ${matchedSkills.join(', ')}`);
      } else {
        score += 10;
        reasons.push(`General engineering capability (${member.role_title})`);
      }

      // 2. Availability & workload headroom
      const capacityRatio =
        1 - member.pending_assignments_count / Math.max(1, member.max_concurrent_assignments);
      if (member.availability_status === 'available') {
        score += Math.max(0, Math.round(capacityRatio * 30));
        reasons.push(
          `Available (${member.pending_assignments_count}/${member.max_concurrent_assignments} active slots)`
        );
      } else if (member.availability_status === 'busy') {
        score += 8;
        reasons.push(`Currently busy (${member.pending_assignments_count} active)`);
      } else {
        score -= 25;
        reasons.push('On leave');
      }

      // 3. Past quality & weighted performance
      score += Math.round((member.performance.weighted_total / 100) * 30);
      reasons.push(
        `Weighted performance: ${member.performance.weighted_total}/100 (${member.completed_orders_count} completed)`
      );

      return { member, score, reasons };
    })
    .sort((a, b) => b.score - a.score);

  return candidates;
}

export interface InventoryForecastItem {
  product_id: string;
  sku: string;
  name: string;
  stock_available: number;
  reorder_level: number;
  recent_outbound_units: number;
  estimated_days_remaining: number | null;
  recommended_reorder_qty: number;
  urgency: 'critical' | 'warning' | 'healthy';
}

export function forecastInventoryDemand(db: EcosystemDatabase): InventoryForecastItem[] {
  return db.products
    .filter((p) => !p.is_archived)
    .map((p) => {
      const outbound = db.stock_movements
        .filter((m) => m.product_id === p.id && m.quantity_delta < 0)
        .reduce((sum, m) => sum + Math.abs(m.quantity_delta), 0);

      const dailyVelocity = Math.max(outbound / 14, 0.25);
      const daysRemaining =
        p.stock_available === 0 ? 0 : Math.round(p.stock_available / dailyVelocity);

      const isCritical = p.stock_available <= Math.floor(p.reorder_level * 0.6);
      const isWarning = p.stock_available <= p.reorder_level;

      const recommendedQty = isWarning
        ? Math.max(p.reorder_level * 3 - p.stock_available, 25)
        : 0;

      const urgency: InventoryForecastItem['urgency'] = isCritical
        ? 'critical'
        : isWarning
        ? 'warning'
        : 'healthy';

      return {
        product_id: p.id,
        sku: p.sku,
        name: p.name,
        stock_available: p.stock_available,
        reorder_level: p.reorder_level,
        recent_outbound_units: outbound,
        estimated_days_remaining: daysRemaining,
        recommended_reorder_qty: recommendedQty,
        urgency,
      };
    })
    .sort((a, b) => {
      const rank = { critical: 0, warning: 1, healthy: 2 };
      return rank[a.urgency] - rank[b.urgency] || a.stock_available - b.stock_available;
    });
}

export async function answerTechnicalQuestion(
  db: EcosystemDatabase,
  query: string,
  orderNumber?: string
): Promise<{ answer: string; sources: { label: string; href: string }[]; mode: 'gemini' | 'grounded_retrieval' }> {
  const q = query.toLowerCase().trim();
  const sources: { label: string; href: string }[] = [];

  // Check order status if requested
  if (orderNumber || q.includes('ze-2026-')) {
    const match = orderNumber || query.match(/ZE-\d{4}-\d+/i)?.[0];
    if (match) {
      const order = db.orders.find(
        (o) => o.order_number.toLowerCase() === match.toLowerCase()
      );
      if (order) {
        sources.push({ label: `Order ${order.order_number}`, href: `/orders?q=${order.order_number}` });
        return {
          answer: `Order **${order.order_number}** is currently **${order.status.replace(/_/g, ' ').toUpperCase()}**. Payment status: **${order.payment_status}**. Total: ₹${order.total_inr.toLocaleString('en-IN')}${
            order.assigned_member_name ? ` (Assigned engineer: ${order.assigned_member_name})` : ''
          }.`,
          sources,
          mode: 'grounded_retrieval',
        };
      }
      return {
        answer: `No verified order matching **${match}** was found in the Z-Electronics database. Please double-check your order number.`,
        sources: [],
        mode: 'grounded_retrieval',
      };
    }
  }

  // Match products from actual catalogue
  const tokens = q.split(/\s+/).filter((t) => t.length >= 2);
  const matchedProducts = db.products
    .filter((p) => !p.is_archived)
    .map((p) => {
      const haystack = `${p.name} ${p.sku} ${p.category_name} ${p.manufacturer} ${p.operating_voltage} ${p.interface_type} ${p.compatibility_tags.join(' ')} ${p.short_description}`.toLowerCase();
      const hits = tokens.reduce((acc, t) => acc + (haystack.includes(t) ? 1 : 0), 0);
      return { product: p, hits };
    })
    .filter((x) => x.hits > 0)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, 3)
    .map((x) => x.product);

  // If Gemini API key is configured on server, use grounded LLM synthesis
  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey && !geminiKey.includes('your-gemini')) {
    try {
      const catalogueContext = matchedProducts.map((p) => ({
        sku: p.sku,
        name: p.name,
        price_inr: p.price_inr,
        stock_available: p.stock_available,
        operating_voltage: p.operating_voltage,
        current_rating: p.current_rating,
        interface_type: p.interface_type,
        datasheet_url: p.datasheet_url,
        specifications: p.specifications,
      }));

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: `You are Z-Intelligence, the technical engineering assistant for Z-Electronics.
STRICT RULES:
- Only cite specifications, voltages, interfaces, prices, and stock levels present in the verified catalogue JSON below.
- Never fabricate specifications or order statuses. If data is missing, state that it is not in the verified datasheet/catalogue.
- Keep answers concise, engineering-grade, and practical.

Verified Catalogue Matches:
${JSON.stringify(catalogueContext, null, 2)}

Customer Question: ${query}`,
                  },
                ],
              },
            ],
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return {
            answer: text,
            sources: matchedProducts.map((p) => ({
              label: `${p.name} (${p.sku})`,
              href: `/components/${p.slug}`,
            })),
            mode: 'gemini',
          };
        }
      }
    } catch {
      // Fall through to deterministic grounded retrieval
    }
  }

  if (matchedProducts.length > 0) {
    const lines = matchedProducts.map(
      (p) =>
        `• **${p.name}** (\`${p.sku}\`) — ₹${p.price_inr.toLocaleString('en-IN')} | Stock: ${p.stock_available} units | Voltage: ${p.operating_voltage} | Interface: ${p.interface_type}`
    );
    return {
      answer: `Based on our verified Z-Electronics component catalogue:\n\n${lines.join('\n')}\n\nAll specifications are sourced directly from manufacturer datasheets linked on each component page.`,
      sources: matchedProducts.map((p) => ({
        label: `${p.name} Datasheet & Specs`,
        href: `/components/${p.slug}`,
      })),
      mode: 'grounded_retrieval',
    };
  }

  return {
    answer:
      'I can answer questions strictly from our verified Z-Electronics catalogue, datasheets, engineering projects, and order records. Try asking about STM32H743, ESP32-S3, ICM-42688-P IMU, LoRa SX1262, voltage compatibility, or an order number like ZE-2026-1001.',
    sources: [{ label: 'Browse Full Component Catalogue', href: '/components' }],
    mode: 'grounded_retrieval',
  };
}
