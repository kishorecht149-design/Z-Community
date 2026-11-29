-- ==============================================================================
-- Z-ELECTRONICS DIGITAL ECOSYSTEM — 003 INITIAL SEED DATA
-- ==============================================================================

-- Roles
INSERT INTO roles (name, display_name, description) VALUES
  ('super_admin', 'Super Admin (Sujith)', 'Full operational control across Storefront, Core Team Portal, Admin Command Centre, and Z-Intelligence'),
  ('admin', 'Operations Administrator', 'Configurable restricted administrative access'),
  ('core_member', 'Core Team Member', 'Internal engineering operations, order assembly, quality audits, and team communication'),
  ('customer', 'Customer', 'Storefront customer, custom project requester, and institutional buyer')
ON CONFLICT (name) DO NOTHING;

-- Permissions
INSERT INTO permissions (code, description) VALUES
  ('products.write', 'Create, edit, and archive products'),
  ('inventory.adjust', 'Perform stock-in, stock-out, and inventory adjustments'),
  ('orders.assign', 'Assign orders to Core Team members'),
  ('audits.approve', 'Review and approve Core Team quality audits'),
  ('team.manage', 'Invite, deactivate, and adjust scores for Core Team members'),
  ('logs.read', 'View immutable system activity logs'),
  ('ai.approve', 'Approve Z-Intelligence assignment and reorder recommendations')
ON CONFLICT (code) DO NOTHING;

-- 14 Required Product Categories
INSERT INTO categories (name, slug, description, sort_order) VALUES
  ('Resistors', 'resistors', 'Precision metal-film, SMD thick-film, and wirewound power resistors', 1),
  ('Capacitors', 'capacitors', 'MLCC ceramic, low-ESR electrolytic, and film suppression capacitors', 2),
  ('Diodes', 'diodes', 'Schottky barrier, Zener voltage reference, and fast-recovery rectifiers', 3),
  ('Transistors', 'transistors', 'Power MOSFETs, logic-level FETs, and matched BJT arrays', 4),
  ('Sensors', 'sensors', 'IMU, environmental, LiDAR ToF, current-sense, and Hall-effect sensors', 5),
  ('Microcontrollers', 'microcontrollers', 'ARM Cortex-M, RISC-V, AVR, and STM32 silicon MCUs', 6),
  ('Arduino Boards', 'arduino-boards', 'Official and industrial-grade Arduino compatible prototyping boards', 7),
  ('ESP32 Boards', 'esp32-boards', 'Dual-core Wi-Fi / BLE / Thread / Zigbee ESP32-S3 and C6 modules', 8),
  ('Raspberry Pi Accessories', 'raspberry-pi-accessories', 'NVMe HATs, PoE+ shields, industrial enclosures, and camera modules', 9),
  ('Communication Modules', 'communication-modules', 'LoRa SX1262, CAN-FD transceivers, RS-485, and UWB RF modules', 10),
  ('Power Supplies', 'power-supplies', 'Isolated DC-DC converters, GaN PD supplies, and precision LDOs', 11),
  ('Development Boards', 'development-boards', 'FPGA, DSP, and high-speed evaluation carrier boards', 12),
  ('Electronic Kits', 'electronic-kits', 'Laboratory-grade soldering, oscilloscope, and embedded training kits', 13),
  ('Custom Project Products', 'custom-project-products', 'Bespoke PCB assemblies, test rigs, and turnkey engineered hardware', 14)
ON CONFLICT (slug) DO NOTHING;
