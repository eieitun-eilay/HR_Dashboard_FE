import {
  LayoutDashboard,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface NavSection {
  heading: string;
  items: NavItem[];
}

export const HR_HOME_NAV: NavItem = {
  label: "Dashboard",
  href: "/hr",
  icon: LayoutDashboard,
};

export const HR_NAV_SECTIONS: NavSection[] = [
  {
    heading: "Management",
    items: [
      { label: "Roles", href: "/hr/roles", icon: ShieldCheck },
      { label: "Candidates", href: "/hr/candidates", icon: Users },
    ],
  },
];
