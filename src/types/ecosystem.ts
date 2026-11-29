export type UserRole = 'super_admin' | 'admin' | 'core_member' | 'customer';

export interface ProductSpecification {
  spec_key: string;
  spec_value: string;
  unit?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  category_id: string;
  category_name: string;
  category_slug: string;
  manufacturer: string;
  short_description: string;
  description: string;
  price_inr: number;
  discount_percent: number;
  gst_rate: number;
  operating_voltage: string;
  current_rating: string;
  interface_type: string;
  package_type: string;
  datasheet_url: string;
  model_3d_type: 'ic_chip' | 'dev_board' | 'sensor' | 'capacitor' | 'resistor' | 'module';
  model_3d_url?: string;
  image_url: string;
  gallery_urls: string[];
  is_featured: boolean;
  is_bestseller: boolean;
  is_archived: boolean;
  stock_available: number;
  reorder_level: number;
  supplier_name: string;
  warehouse_bin: string;
  compatibility_tags: string[];
  related_product_ids: string[];
  specifications: ProductSpecification[];
  rating_avg: number;
  review_count: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  sort_order: number;
}

export interface CartItem {
  product_id: string;
  quantity: number;
}

export type OrderStatus =
  | 'pending_payment'
  | 'paid'
  | 'assigned'
  | 'in_assembly'
  | 'audit_submitted'
  | 'approved'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export interface OrderItem {
  id: string;
  product_id: string;
  sku: string;
  product_name: string;
  quantity: number;
  unit_price_inr: number;
  gst_rate: number;
  line_total_inr: number;
}

export interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  status: OrderStatus;
  subtotal_inr: number;
  gst_amount_inr: number;
  shipping_inr: number;
  total_inr: number;
  shipping_address: {
    line1: string;
    city: string;
    state: string;
    pincode: string;
    phone: string;
  };
  billing_gstin?: string;
  invoice_number: string;
  payment_status: 'created' | 'authorized' | 'captured' | 'failed' | 'refunded';
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  assigned_member_id?: string;
  assigned_member_name?: string;
  tracking_number?: string;
  carrier?: string;
  items: OrderItem[];
  created_at: string;
  updated_at: string;
}

export interface CoreTeamMember {
  id: string;
  member_code: string;
  full_name: string;
  email: string;
  role_title: string;
  skills: string[];
  expertise_summary: string;
  avatar_url: string;
  join_date: string;
  availability_status: 'available' | 'busy' | 'on_leave';
  max_concurrent_assignments: number;
  assigned_orders_count: number;
  completed_orders_count: number;
  pending_assignments_count: number;
  audits_completed_count: number;
  achievements: string[];
  performance: {
    quality_score: number;      // 35%
    timeliness_score: number;   // 25%
    audit_score: number;        // 20%
    admin_review_score: number; // 20%
    weighted_total: number;
    adjustment_reason?: string;
  };
  admin_feedback: {
    id: string;
    author_name: string;
    rating: number;
    comment: string;
    created_at: string;
  }[];
  is_active: boolean;
}

export interface Assignment {
  id: string;
  order_id: string;
  order_number: string;
  team_member_id: string;
  team_member_name: string;
  status: 'assigned' | 'in_progress' | 'ready_for_audit' | 'approved' | 'rework_requested';
  technical_notes: string;
  due_at: string;
  created_at: string;
  updated_at: string;
}

export interface AuditRecord {
  id: string;
  audit_code: string;
  assignment_id: string;
  order_id: string;
  order_number: string;
  team_member_id: string;
  team_member_name: string;
  checklist: { item: string; passed: boolean }[];
  findings: string;
  evidence_urls: string[];
  status: 'pending_review' | 'approved' | 'revision_required';
  reviewer_name?: string;
  reviewer_notes?: string;
  approved_at?: string;
  created_at: string;
}

export interface TeamConversation {
  id: string;
  channel_type: 'direct' | 'group' | 'order_thread';
  title: string;
  order_number?: string;
  participant_ids: string[];
  unread_count: number;
  updated_at: string;
}

export interface TeamMessage {
  id: string;
  conversation_id: string;
  sender_id: string;
  sender_name: string;
  sender_role: string;
  body: string;
  attachment_name?: string;
  attachment_url?: string;
  read_by: string[];
  created_at: string;
}

export interface ActivityLog {
  id: string;
  actor_name: string;
  action: string;
  entity_type: string;
  entity_id: string;
  previous_value: Record<string, unknown> | null;
  new_value: Record<string, unknown> | null;
  created_at: string;
}

export interface AIRecommendation {
  id: string;
  recommendation_type: 'assignment' | 'inventory_reorder' | 'platform_alert';
  target_entity_id: string;
  summary: string;
  confidence_score: number;
  payload: Record<string, unknown>;
  status: 'pending_approval' | 'approved' | 'dismissed';
  created_at: string;
}

export interface EngineeringProject {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  architecture_notes: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Laboratory' | 'Industrial';
  estimated_cost_inr: number;
  image_url: string;
  bom_product_ids: string[];
  is_featured: boolean;
}

export interface ProjectRequest {
  id: string;
  request_code: string;
  contact_name: string;
  contact_email: string;
  organization?: string;
  category: string;
  title: string;
  requirements: string;
  budget_inr: number;
  reference_doc_name?: string;
  status: 'submitted' | 'under_review' | 'quoted' | 'approved' | 'in_progress' | 'completed';
  quoted_amount_inr?: number;
  admin_notes?: string;
  created_at: string;
}

export interface StockMovement {
  id: string;
  product_id: string;
  sku: string;
  product_name: string;
  movement_type: 'stock_in' | 'stock_out' | 'adjustment' | 'order_deduction' | 'order_restore';
  quantity_delta: number;
  previous_quantity: number;
  new_quantity: number;
  reason: string;
  performed_by: string;
  created_at: string;
}
