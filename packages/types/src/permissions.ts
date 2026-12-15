// Single source of truth for the granular permission list.
// Backend syncs these as Permission rows; frontend uses the same keys to gate UI.

export const PERMISSIONS = [
  { key: "pos.checkout", label: "Point of Sale — Finalize Payments & Checkout", category: "Sales" },
  { key: "waiter.access", label: "Waiter — Take Orders Only (No Checkout)", category: "Sales" },
  { key: "sales.view", label: "View Sales Summary", category: "Sales" },
  { key: "orders.create", label: "Create Orders", category: "Orders" },
  { key: "orders.edit", label: "Edit Orders", category: "Orders" },
  { key: "orders.cancel", label: "Cancel Orders", category: "Orders" },
  { key: "orders.accept", label: "Accept / Decline Incoming Orders", category: "Orders" },
  { key: "discounts.apply", label: "Apply Discounts", category: "Orders" },
  { key: "discounts.unlimited", label: "Discount Above the Cashier Limit", category: "Orders" },
  { key: "refunds.process", label: "Process Refunds", category: "Orders" },
  { key: "orders.delete", label: "Delete Past Transactions (admin password)", category: "Orders" },
  { key: "bills.print", label: "Print Bills", category: "Orders" },
  { key: "tables.view", label: "Tables — View Floors & Tables", category: "Tables" },
  { key: "tables.manage", label: "Tables — Manage Floors & Tables", category: "Tables" },
  { key: "nfc.manage", label: "Tables — Manage NFC Tags & Ordering Mode", category: "Tables" },
  { key: "table.session", label: "Tables — Open & Close Table Sessions", category: "Tables" },
  { key: "menu.view", label: "Menu — View Menu", category: "Menu" },
  { key: "menu.manage", label: "Menu — Manage Categories & Items", category: "Menu" },
  { key: "menu.price", label: "Menu — Change Selling Prices", category: "Menu" },
  { key: "kds.manage", label: "Kitchen Display (KDS)", category: "Kitchen" },
  { key: "reservations.manage", label: "Reservations", category: "Reservations" },
  { key: "customers.manage", label: "Customers & Debt Tracking", category: "Customers" },
  { key: "ratings.view", label: "View Customer Ratings", category: "Customers" },
  { key: "settings.manage", label: "Settings — Manage Restaurant & Branch", category: "Admin" },
  { key: "users.manage", label: "Settings — Manage User Accounts", category: "Admin" },
  { key: "roles.manage", label: "Settings — Manage Roles & Section Permissions", category: "Admin" },
  { key: "audit_log.view", label: "Settings — View Audit Log", category: "Admin" },
  { key: "data.export", label: "Settings — Export Audit Data", category: "Admin" },
  { key: "backup.manage", label: "Settings — Manage Backups", category: "Admin" },
  { key: "system.update", label: "Settings — Manage App Updates", category: "Admin" },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const PERMISSION_IMPLIES: Partial<Record<PermissionKey, PermissionKey[]>> = {
  "menu.manage": ["menu.view"],
  "tables.manage": ["tables.view"],
};

/** True when `held` satisfies `required`, directly or through PERMISSION_IMPLIES. */
export function permissionSatisfied(held: readonly string[], required: string): boolean {
  if (held.includes(`!${required}`)) return false;
  if (held.includes(required)) return true;
  return Object.entries(PERMISSION_IMPLIES).some(
    ([owner, implied]) => held.includes(owner) && (implied as string[]).includes(required),
  );
}

export const STAFF_ROLES = [
  "OWNER",
  "ADMINISTRATOR",
  "RESTAURANT_MANAGER",
  "CASHIER",
  "WAITER",
  "KITCHEN_STAFF",
  "CHEF",
  "BARTENDER",
] as const;

export type StaffRole = (typeof STAFF_ROLES)[number];

export const DEFAULT_ROLE_PERMISSIONS: Record<StaffRole, PermissionKey[]> = {
  OWNER: PERMISSIONS.map((p) => p.key),
  ADMINISTRATOR: PERMISSIONS.map((p) => p.key),
  RESTAURANT_MANAGER: [
    "sales.view",
    "pos.checkout",
    "waiter.access",
    "orders.create",
    "orders.edit",
    "orders.cancel",
    "orders.accept",
    "discounts.apply",
    "discounts.unlimited",
    "bills.print",
    "tables.manage",
    "tables.view",
    "menu.manage",
    "menu.view",
    "menu.price",
    "kds.manage",
    "reservations.manage",
    "customers.manage",
    "refunds.process",
    "table.session",
    "ratings.view",
    "nfc.manage",
  ],
  CASHIER: [
    "table.session",
    "pos.checkout",
    "waiter.access",
    "orders.create",
    "orders.edit",
    "orders.accept",
    "bills.print",
    "discounts.apply",
    "sales.view",
    "customers.manage",
    "menu.view",
    "tables.view",
  ],
  WAITER: [
    "table.session",
    "waiter.access",
    "orders.create",
    "orders.edit",
    "orders.accept",
    "tables.view",
    "menu.view",
    "bills.print",
  ],
  KITCHEN_STAFF: ["kds.manage", "orders.accept"],
  CHEF: ["kds.manage", "orders.accept", "menu.manage", "menu.view"],
  BARTENDER: ["waiter.access", "orders.create", "orders.accept", "kds.manage", "menu.view", "tables.view"],
};
