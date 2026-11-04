"use client";

import { useCallback, useState } from "react";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { MobileSidebar } from "./MobileSidebar";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const openMobileNav  = useCallback(() => setIsMobileNavOpen(true),  []);
  const closeMobileNav = useCallback(() => setIsMobileNavOpen(false), []);

  return (
    <div className="flex min-h-screen flex-col bg-neutral-50 dark:bg-neutral-950">
      <Navbar onMenuClick={openMobileNav} />

      <div className="flex flex-1">
        <Sidebar />

        <MobileSidebar isOpen={isMobileNavOpen} onClose={closeMobileNav} />

        <main className="flex-1 lg:ml-64">
          <div className="mx-auto w-full  px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
