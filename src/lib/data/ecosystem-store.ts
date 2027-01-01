import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import type {
  ActiveEngineeringProject,
  ActivityLog,
  AdminRoleDef,
  AIRecommendation,
  Assignment,
  AuditRecord,
  Brand,
  Category,
  ComponentAllocation,
  CoreTeamMember,
  EngineerApplication,
  EngineeringProject,
  EngineeringQuotation,
  EngineerPayout,
  NotificationLog,
  Order,
  Product,
  ProjectRequest,
  ProjectTask,
  Promotion,
  PurchaseOrder,
  SiteSettings,
  StockMovement,
  Supplier,
  SupportTicket,
  TeamConversation,
  TeamMessage,
  WorkspaceDeliverable,
} from '@/types/ecosystem';
import {
  SEED_ACTIVE_PROJECTS,
  SEED_ADMIN_ROLES,
  SEED_ALLOCATIONS,
  SEED_BRANDS,
  SEED_DELIVERABLES,
  SEED_ENGINEER_APPLICATIONS,
  SEED_ENGINEER_PAYOUTS,
  SEED_NOTIFICATION_LOGS,
  SEED_PROJECT_TASKS,
  SEED_PROMOTIONS,
  SEED_PURCHASE_ORDERS,
  SEED_QUOTATIONS,
  SEED_SITE_SETTINGS,
  SEED_SUPPLIERS,
  SEED_SUPPORT_TICKETS,
} from './admin-seed';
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
  brands: Brand[];
  suppliers: Supplier[];
  purchase_orders: PurchaseOrder[];
  promotions: Promotion[];
  support_tickets: SupportTicket[];
  active_projects: ActiveEngineeringProject[];
  project_tasks: ProjectTask[];
  quotations: EngineeringQuotation[];
  component_allocations: ComponentAllocation[];
  workspace_deliverables: WorkspaceDeliverable[];
  site_settings: SiteSettings;
  admin_roles: AdminRoleDef[];
  engineer_applications: EngineerApplication[];
  notification_logs: NotificationLog[];
  engineer_payouts: EngineerPayout[];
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
    brands: structuredClone(SEED_BRANDS),
    suppliers: structuredClone(SEED_SUPPLIERS),
    purchase_orders: structuredClone(SEED_PURCHASE_ORDERS),
    promotions: structuredClone(SEED_PROMOTIONS),
    support_tickets: structuredClone(SEED_SUPPORT_TICKETS),
    active_projects: structuredClone(SEED_ACTIVE_PROJECTS),
    project_tasks: structuredClone(SEED_PROJECT_TASKS),
    quotations: structuredClone(SEED_QUOTATIONS),
    component_allocations: structuredClone(SEED_ALLOCATIONS),
    workspace_deliverables: structuredClone(SEED_DELIVERABLES),
    site_settings: structuredClone(SEED_SITE_SETTINGS),
    admin_roles: structuredClone(SEED_ADMIN_ROLES),
    engineer_applications: structuredClone(SEED_ENGINEER_APPLICATIONS),
    notification_logs: structuredClone(SEED_NOTIFICATION_LOGS),
    engineer_payouts: structuredClone(SEED_ENGINEER_PAYOUTS),
  };
}

function ensureAdminCollections(db: EcosystemDatabase): EcosystemDatabase {
  if (!db.brands) db.brands = structuredClone(SEED_BRANDS);
  if (!db.suppliers) db.suppliers = structuredClone(SEED_SUPPLIERS);
  if (!db.purchase_orders) db.purchase_orders = structuredClone(SEED_PURCHASE_ORDERS);
  if (!db.promotions) db.promotions = structuredClone(SEED_PROMOTIONS);
  if (!db.support_tickets) db.support_tickets = structuredClone(SEED_SUPPORT_TICKETS);
  if (!db.active_projects) db.active_projects = structuredClone(SEED_ACTIVE_PROJECTS);
  if (!db.project_tasks) db.project_tasks = structuredClone(SEED_PROJECT_TASKS);
  if (!db.quotations) db.quotations = structuredClone(SEED_QUOTATIONS);
  if (!db.component_allocations) db.component_allocations = structuredClone(SEED_ALLOCATIONS);
  if (!db.workspace_deliverables) db.workspace_deliverables = structuredClone(SEED_DELIVERABLES);
  if (!db.site_settings) db.site_settings = structuredClone(SEED_SITE_SETTINGS);
  if (!db.admin_roles) db.admin_roles = structuredClone(SEED_ADMIN_ROLES);
  if (!db.engineer_applications) db.engineer_applications = structuredClone(SEED_ENGINEER_APPLICATIONS);
  if (!db.notification_logs) db.notification_logs = structuredClone(SEED_NOTIFICATION_LOGS);
  if (!db.engineer_payouts) db.engineer_payouts = structuredClone(SEED_ENGINEER_PAYOUTS);
  return db;
}

let memoryDb: EcosystemDatabase | null = null;

export function readDb(): EcosystemDatabase {
  if (memoryDb) return ensureAdminCollections(memoryDb);
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, 'utf-8');
      memoryDb = ensureAdminCollections(JSON.parse(raw) as EcosystemDatabase);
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
