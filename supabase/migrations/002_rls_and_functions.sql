-- ==============================================================================
-- Z-ELECTRONICS DIGITAL ECOSYSTEM — 002 RLS, TRIGGERS & TRANSACTIONAL RPCS
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. ROLE HELPER FUNCTIONS (SECURITY DEFINER)
-- ------------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS TEXT
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT r.name
  FROM users u
  JOIN roles r ON r.id = u.role_id
  WHERE u.id = auth.uid() AND u.is_active = TRUE
  LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(public.current_user_role() IN ('super_admin', 'admin'), FALSE);
$$;

CREATE OR REPLACE FUNCTION public.is_core_member()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(public.current_user_role() IN ('super_admin', 'admin', 'core_member'), FALSE);
$$;

-- ------------------------------------------------------------------------------
-- 2. IMMUTABLE ACTIVITY LOG PROTECTION
-- ------------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.prevent_activity_log_mutation()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION 'activity_logs is immutable and cannot be updated or deleted.';
END;
$$;

DROP TRIGGER IF EXISTS trg_activity_logs_immutable ON activity_logs;
CREATE TRIGGER trg_activity_logs_immutable
  BEFORE UPDATE OR DELETE ON activity_logs
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_activity_log_mutation();

-- ------------------------------------------------------------------------------
-- 3. TRANSACTIONAL INVENTORY DEDUCTION (CONCURRENT ORDER SAFE)
-- ------------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.deduct_inventory_for_order(
  p_order_id UUID,
  p_actor_id UUID DEFAULT NULL
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_item RECORD;
  v_prev_qty INTEGER;
  v_new_qty INTEGER;
BEGIN
  FOR v_item IN
    SELECT oi.product_id, oi.quantity, oi.sku
    FROM order_items oi
    WHERE oi.order_id = p_order_id
    ORDER BY oi.product_id ASC
  LOOP
    -- Lock row to prevent concurrent over-selling
    SELECT quantity_available
    INTO v_prev_qty
    FROM inventory
    WHERE product_id = v_item.product_id
    FOR UPDATE;

    IF v_prev_qty IS NULL THEN
      RAISE EXCEPTION 'Inventory record missing for SKU %', v_item.sku;
    END IF;

    IF v_prev_qty < v_item.quantity THEN
      RAISE EXCEPTION 'Insufficient stock for SKU % (available: %, requested: %)',
        v_item.sku, v_prev_qty, v_item.quantity;
    END IF;

    v_new_qty := v_prev_qty - v_item.quantity;

    UPDATE inventory
    SET quantity_available = v_new_qty,
        updated_at = NOW()
    WHERE product_id = v_item.product_id;

    INSERT INTO stock_movements (
      product_id, movement_type, quantity_delta, previous_quantity,
      new_quantity, reference_id, reason, performed_by
    ) VALUES (
      v_item.product_id, 'order_deduction', -v_item.quantity, v_prev_qty,
      v_new_qty, p_order_id, 'Verified payment order deduction', p_actor_id
    );
  END LOOP;
END;
$$;

-- Admin transactional stock adjustment
CREATE OR REPLACE FUNCTION public.adjust_inventory_transactional(
  p_product_id UUID,
  p_delta INTEGER,
  p_movement_type TEXT,
  p_reason TEXT,
  p_actor_id UUID
)
RETURNS TABLE(previous_quantity INTEGER, new_quantity INTEGER)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_prev INTEGER;
  v_new INTEGER;
BEGIN
  SELECT quantity_available INTO v_prev
  FROM inventory
  WHERE product_id = p_product_id
  FOR UPDATE;

  IF v_prev IS NULL THEN
    RAISE EXCEPTION 'Inventory record not found for product %', p_product_id;
  END IF;

  v_new := v_prev + p_delta;
  IF v_new < 0 THEN
    RAISE EXCEPTION 'Stock cannot become negative (current: %, delta: %)', v_prev, p_delta;
  END IF;

  UPDATE inventory
  SET quantity_available = v_new,
      updated_at = NOW()
  WHERE product_id = p_product_id;

  INSERT INTO stock_movements (
    product_id, movement_type, quantity_delta, previous_quantity,
    new_quantity, reason, performed_by
  ) VALUES (
    p_product_id, p_movement_type, p_delta, v_prev,
    v_new, p_reason, p_actor_id
  );

  RETURN QUERY SELECT v_prev, v_new;
END;
$$;

-- ------------------------------------------------------------------------------
-- 4. ENABLE ROW LEVEL SECURITY ON ALL TABLES
-- ------------------------------------------------------------------------------

ALTER TABLE roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE role_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_specifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE stock_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE institutional_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE audits ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE performance_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversation_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_recommendations ENABLE ROW LEVEL SECURITY;

-- Public catalogue read policies
CREATE POLICY "Public can read categories" ON categories FOR SELECT USING (TRUE);
CREATE POLICY "Public can read active products" ON products FOR SELECT USING (is_archived = FALSE OR public.is_admin());
CREATE POLICY "Public can read product images" ON product_images FOR SELECT USING (TRUE);
CREATE POLICY "Public can read product specs" ON product_specifications FOR SELECT USING (TRUE);
CREATE POLICY "Public can read stock availability" ON inventory FOR SELECT USING (TRUE);
CREATE POLICY "Public can read projects" ON projects FOR SELECT USING (TRUE);
CREATE POLICY "Public can read reviews" ON reviews FOR SELECT USING (TRUE);

-- Admin full write policies on catalogue
CREATE POLICY "Admins manage categories" ON categories FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage products" ON products FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage product_images" ON product_images FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage product_specs" ON product_specifications FOR ALL USING (public.is_admin());
CREATE POLICY "Admins manage inventory" ON inventory FOR ALL USING (public.is_admin());
CREATE POLICY "Admins read stock_movements" ON stock_movements FOR SELECT USING (public.is_admin());

-- User & profile policies
CREATE POLICY "Users read own user row" ON users FOR SELECT USING (id = auth.uid() OR public.is_admin());
CREATE POLICY "Users read own profile" ON profiles FOR SELECT USING (user_id = auth.uid() OR public.is_core_member());
CREATE POLICY "Users update own profile" ON profiles FOR UPDATE USING (user_id = auth.uid() OR public.is_admin());

-- Customer orders & carts (strictly isolated from other customers)
CREATE POLICY "Customers read own record" ON customers FOR SELECT USING (user_id = auth.uid() OR public.is_admin());
CREATE POLICY "Customers manage own orders" ON orders FOR SELECT USING (
  customer_id IN (SELECT id FROM customers WHERE user_id = auth.uid())
  OR public.is_admin()
  OR id IN (
    SELECT a.order_id FROM assignments a
    JOIN team_members tm ON tm.id = a.team_member_id
    WHERE tm.user_id = auth.uid()
  )
);
CREATE POLICY "Customers read own order items" ON order_items FOR SELECT USING (
  order_id IN (SELECT id FROM orders)
);
CREATE POLICY "Customers read own payments" ON payments FOR SELECT USING (
  order_id IN (
    SELECT o.id FROM orders o JOIN customers c ON c.id = o.customer_id WHERE c.user_id = auth.uid()
  ) OR public.is_admin()
);
CREATE POLICY "Customers read own shipments" ON shipments FOR SELECT USING (
  order_id IN (SELECT id FROM orders)
);

-- Core Team Portal isolation (customers CANNOT access team_members, assignments, audits, messages)
CREATE POLICY "Core team reads member directory" ON team_members FOR SELECT USING (public.is_core_member());
CREATE POLICY "Admins manage team_members" ON team_members FOR ALL USING (public.is_admin());

CREATE POLICY "Members read own assignments, admins read all" ON assignments FOR SELECT USING (
  public.is_admin() OR team_member_id IN (SELECT id FROM team_members WHERE user_id = auth.uid())
);
CREATE POLICY "Members update own assignments, admins all" ON assignments FOR UPDATE USING (
  public.is_admin() OR team_member_id IN (SELECT id FROM team_members WHERE user_id = auth.uid())
);
CREATE POLICY "Admins insert assignments" ON assignments FOR INSERT WITH CHECK (public.is_admin());

CREATE POLICY "Members read own audits, admins read all" ON audits FOR SELECT USING (
  public.is_admin() OR team_member_id IN (SELECT id FROM team_members WHERE user_id = auth.uid())
);
CREATE POLICY "Members create/update own audits" ON audits FOR INSERT WITH CHECK (
  public.is_core_member()
);
CREATE POLICY "Admins update audits" ON audits FOR UPDATE USING (public.is_admin());

CREATE POLICY "Core team reads audit evidence" ON audit_evidence FOR SELECT USING (public.is_core_member());
CREATE POLICY "Core team inserts audit evidence" ON audit_evidence FOR INSERT WITH CHECK (public.is_core_member());

CREATE POLICY "Members read own performance scores, admins all" ON performance_scores FOR SELECT USING (
  public.is_admin() OR team_member_id IN (SELECT id FROM team_members WHERE user_id = auth.uid())
);
CREATE POLICY "Admins manage performance scores" ON performance_scores FOR ALL USING (public.is_admin());

CREATE POLICY "Members read non-private feedback, admins all" ON feedback FOR SELECT USING (
  public.is_admin() OR (team_member_id IN (SELECT id FROM team_members WHERE user_id = auth.uid()) AND is_private_to_admin = FALSE)
);

-- Real-time Messaging (strictly Core Team & Admins; customers excluded)
CREATE POLICY "Members read their conversations" ON conversations FOR SELECT USING (
  public.is_core_member() AND (
    public.is_admin() OR id IN (SELECT conversation_id FROM conversation_members WHERE user_id = auth.uid())
  )
);
CREATE POLICY "Members read messages in their conversations" ON messages FOR SELECT USING (
  public.is_core_member() AND conversation_id IN (
    SELECT conversation_id FROM conversation_members WHERE user_id = auth.uid()
  )
);
CREATE POLICY "Members send messages in their conversations" ON messages FOR INSERT WITH CHECK (
  public.is_core_member() AND sender_id = auth.uid() AND conversation_id IN (
    SELECT conversation_id FROM conversation_members WHERE user_id = auth.uid()
  )
);

-- Notifications & Activity Logs
CREATE POLICY "Users read own notifications" ON notifications FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users update own notifications" ON notifications FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "Admins read activity logs" ON activity_logs FOR SELECT USING (public.is_admin());
CREATE POLICY "Admins manage AI recommendations" ON ai_recommendations FOR ALL USING (public.is_admin());
