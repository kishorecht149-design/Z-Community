import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import type {
  ActivityLog,
  AIRecommendation,
  Assignment,
  AuditRecord,
  Category,
  CoreTeamMember,
  EngineeringProject,
  Order,
  Product,
  ProjectRequest,
  StockMovement,
  TeamConversation,
  TeamMessage,
} from '@/types/ecosystem';
import {
  SEED_ACTIVITY_LOGS,
  SEED_AI_RECOMMENDATIONS,
  SEED_ASSIGNMENTS,
  SEED_AUDITS,
  SEED_CATEGORIES,
  SEED_CONVERSATIONS,
  SEED_CORE_TEAM,
  SEED_MESSAGES,
  SEED_ORDERS,
  SEED_PRODUCTS,
  SEED_PROJECT_REQUESTS,
  SEED_PROJECTS,
  SEED_STOCK_MOVEMENTS,
} from './seed';

export interface InstitutionalEnquiry {
  id: string;
  enquiry_type: 'bulk' | 'college' | 'institutional';
  organization_name: string;
  contact_name: string;
  contact_email: string;
  contact_phone?: string;
  estimated_quantity: number;
  details: string;
  status: 'new' | 'contacted' | 'quoted';
  created_at: string;
}

export interface EcosystemNotification {
  id: string;
  recipient_id: string; // 'sujith' | team_member.id | customer email
  title: string;
  body: string;
  category: string;
  link_url?: string;
  is_read: boolean;
  created_at: string;
}

export interface EcosystemDatabase {
  categories: Category[];
  products: Product[];
  orders: Order[];
  projects: EngineeringProject[];
  project_requests: ProjectRequest[];
  enquiries: InstitutionalEnquiry[];
  team_members: CoreTeamMember[];
  assignments: Assignment[];
  audits: AuditRecord[];
  conversations: TeamConversation[];
  messages: TeamMessage[];
  notifications: EcosystemNotification[];
  activity_logs: ActivityLog[];
  ai_recommendations: AIRecommendation[];
  stock_movements: StockMovement[];
  processed_webhook_events: string[];
}

const STORE_FILE = path.join('/tmp', 'z-electronics-ecosystem-db.json');

function createInitialDb(): EcosystemDatabase {
  return {
    categories: structuredClone(SEED_CATEGORIES),
    products: structuredClone(SEED_PRODUCTS),
    orders: structuredClone(SEED_ORDERS),
    projects: structuredClone(SEED_PROJECTS),
    project_requests: structuredClone(SEED_PROJECT_REQUESTS),
    enquiries: [],
    team_members: structuredClone(SEED_CORE_TEAM),
    assignments: structuredClone(SEED_ASSIGNMENTS),
    audits: structuredClone(SEED_AUDITS),
    conversations: structuredClone(SEED_CONVERSATIONS),
    messages: structuredClone(SEED_MESSAGES),
    notifications: [
      {
        id: 'notif-1',
        recipient_id: 'sujith',
        title: 'New Paid Order ZE-2026-1001',
        body: 'Z-Intelligence recommends Arjun Menon (ZC-01) for STM32H743 + IMU fulfillment.',
        category: 'ai_recommendation',
        link_url: '/admin/orders',
        is_read: false,
        created_at: '2026-11-28T11:22:00Z',
      },
      {
        id: 'notif-2',
        recipient_id: 'sujith',
        title: 'Audit Ready for Review: AUD-2026-0301',
        body: 'Kavya Nair submitted VNA & SPI audit evidence for Order ZE-2026-1002.',
        category: 'audit',
        link_url: '/admin/audits',
        is_read: false,
        created_at: '2026-11-28T16:45:00Z',
      },
    ],
    activity_logs: structuredClone(SEED_ACTIVITY_LOGS),
    ai_recommendations: structuredClone(SEED_AI_RECOMMENDATIONS),
    stock_movements: structuredClone(SEED_STOCK_MOVEMENTS),
    processed_webhook_events: [],
  };
}

let memoryDb: EcosystemDatabase | null = null;

export function readDb(): EcosystemDatabase {
  if (memoryDb) return memoryDb;
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, 'utf-8');
      memoryDb = JSON.parse(raw) as EcosystemDatabase;
      return memoryDb;
    }
  } catch {
    // Fallback to fresh seed if temp file is unreadable
  }
  memoryDb = createInitialDb();
  writeDb(memoryDb);
  return memoryDb;
}

export function writeDb(db: EcosystemDatabase): void {
  memoryDb = db;
  try {
    fs.writeFileSync(STORE_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch {
    // Ignore read-only fs errors in serverless environments; memoryDb still persists for warm invocations
  }
}

export function appendActivityLog(
  db: EcosystemDatabase,
  entry: Omit<ActivityLog, 'id' | 'created_at'>
): void {
  db.activity_logs.unshift({
    id: `log-${crypto.randomUUID().slice(0, 8)}`,
    ...entry,
    created_at: new Date().toISOString(),
  });
}

export function adjustStockTransactional(
  db: EcosystemDatabase,
  productId: string,
  delta: number,
  movementType: StockMovement['movement_type'],
  reason: string,
  performedBy: string
): { previous: number; next: number } {
  const product = db.products.find((p) => p.id === productId);
  if (!product) {
    throw new Error(`Product ${productId} not found`);
  }
  const previous = product.stock_available;
  const next = previous + delta;
  if (next < 0) {
    throw new Error(`Insufficient stock for ${product.sku} (available: ${previous}, requested delta: ${delta})`);
  }
  product.stock_available = next;

  db.stock_movements.unshift({
    id: `sm-${crypto.randomUUID().slice(0, 8)}`,
    product_id: product.id,
    sku: product.sku,
    product_name: product.name,
    movement_type: movementType,
    quantity_delta: delta,
    previous_quantity: previous,
    new_quantity: next,
    reason,
    performed_by: performedBy,
    created_at: new Date().toISOString(),
  });

  return { previous, next };
}
