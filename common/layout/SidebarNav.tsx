"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/common/utils/cn";
import {
  HR_HOME_NAV,
  HR_NAV_SECTIONS,
  type NavItem,
} from "@/common/constants/dashboard_nav";

function NavItemLink({
  item,
  isActive,
  onClick,
}: {
  item: NavItem;
  isActive: boolean;
  onClick?: () => void;
}) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
        isActive
          ? "bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-white"
          : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800/60 dark:hover:text-white"
      )}
    >
      <Icon
        className={cn(
          "h-4 w-4 shrink-0",
          isActive
            ? "text-blue-600 dark:text-blue-400"
            : "text-neutral-400 dark:text-neutral-500"
        )}
      />
      {item.label}
    </Link>
  );
}

export interface SidebarNavProps {
  onNavigate?: () => void;
  className?: string;
}

export function SidebarNav({ onNavigate, className }: SidebarNavProps) {
  const pathname = usePathname();

  const isItemActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav className={cn("flex flex-col gap-1 px-3 py-4", className)}>
      <NavItemLink
        item={HR_HOME_NAV}
        isActive={isItemActive(HR_HOME_NAV.href)}
        onClick={onNavigate}
      />

      {HR_NAV_SECTIONS.map((section) => (
        <div key={section.heading} className="mt-5">
          <p className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
            {section.heading}
          </p>
          <div className="flex flex-col gap-1">
            {section.items.map((item) => (
              <NavItemLink
                key={item.href}
                item={item}
                isActive={isItemActive(item.href)}
                onClick={onNavigate}
              />
            ))}
          </div>
        </div>
      ))}
    </nav>
  );
}
