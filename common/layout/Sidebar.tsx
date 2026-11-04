"use client";

import { SidebarNav } from "./SidebarNav";

export function Sidebar() {
  return (
    <aside
      className="
        fixed left-0 top-16 bottom-0 z-30 hidden w-64 flex-col overflow-y-auto
        border-r border-neutral-200 bg-white
        dark:border-neutral-800 dark:bg-neutral-900
        lg:flex
      "
      aria-label="Main navigation"
    >
      <SidebarNav />
    </aside>
  );
}
