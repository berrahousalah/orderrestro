import {
  CalendarClock,
  ChefHat,
  ConciergeBell,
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
  { labelKey: "nav.pos", href: "/pos", icon: ShoppingCart, permission: "pos.checkout" },
  { labelKey: "Waiter", href: "/waiter", icon: ConciergeBell, permission: "waiter.access" },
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

/** Sidebar sections. Each group opens and closes from its heading. */
export const NAV_GROUPS: NavGroup[] = [
  { id: "sales", labelKey: "nav.group.sales", icon: ShoppingCart, hrefs: ["/pos", "/waiter", "/tables", "/reservations"] },
  { id: "kitchen", labelKey: "nav.group.kitchen", icon: ChefHat, hrefs: ["/menu", "/kds"] },
  { id: "people", labelKey: "nav.group.people", icon: UsersRound, hrefs: ["/customers"] },
  { id: "admin", labelKey: "nav.group.admin", icon: Settings, hrefs: ["/settings"] },
];
