import {
  CalendarClock,
  ChefHat,
  LayoutDashboard,
  ClipboardList,
  LayoutGrid,
  Settings,
  ShoppingCart,
  UsersRound,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  labelKey: string;
  href: string;
  icon: LucideIcon;
  permission?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { labelKey: "nav.dashboard", href: "/dashboard", icon: LayoutDashboard, permission: "dashboard.sales.view" },
  { labelKey: "nav.pos", href: "/pos", icon: ShoppingCart, permission: "orders.create" },
  { labelKey: "nav.orders", href: "/orders", icon: ClipboardList, permission: "orders.create" },
  { labelKey: "nav.tables", href: "/tables", icon: LayoutGrid, permission: "tables.view" },
  {
    labelKey: "nav.reservations",
    href: "/reservations",
    icon: CalendarClock,
    permission: "reservations.manage",
  },
  { labelKey: "nav.menu", href: "/menu", icon: UtensilsCrossed, permission: "menu.view" },
  { labelKey: "nav.kds", href: "/kds", icon: ChefHat, permission: "kds.manage" },
  { labelKey: "nav.customers", href: "/customers", icon: UsersRound, permission: "customers.manage" },
  { labelKey: "nav.settings", href: "/settings", icon: Settings, permission: "settings.manage" },
];

export interface NavGroup {
  id: string;
  labelKey: string;
  icon: LucideIcon;
  hrefs: string[];
}

/** Sidebar sections. Dashboard stays on top by itself; each group opens and closes from its heading. */
export const NAV_GROUPS: NavGroup[] = [
  { id: "sales", labelKey: "nav.group.sales", icon: ShoppingCart, hrefs: ["/pos", "/orders", "/tables", "/reservations"] },
  { id: "kitchen", labelKey: "nav.group.kitchen", icon: ChefHat, hrefs: ["/menu", "/kds"] },
  { id: "people", labelKey: "nav.group.people", icon: UsersRound, hrefs: ["/customers"] },
  { id: "admin", labelKey: "nav.group.admin", icon: Settings, hrefs: ["/settings"] },
];
