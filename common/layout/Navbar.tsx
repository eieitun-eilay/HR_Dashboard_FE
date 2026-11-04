"use client";

import Link from "next/link";
import { Bell, Menu, Search } from "lucide-react";
import { cn } from "@/common/utils/cn";

export interface NavbarProps {
  onMenuClick: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  return (
    <header className="
      sticky top-0 z-40
      flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8
      border-b border-neutral-200 bg-white
      dark:border-neutral-800 dark:bg-neutral-900
    ">
      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="
            rounded-lg p-1.5 text-neutral-500
            hover:bg-neutral-100 hover:text-neutral-900
            focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
            dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white
            lg:hidden
          "
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link
          href="/hr/dashboard"
          className="text-base font-bold tracking-tight text-neutral-900 dark:text-white"
        >
          Talo<span className="text-blue-600 dark:text-blue-400">Trace</span>
        </Link>
      </div>

      <div className="hidden min-w-0 flex-1 justify-center sm:flex">
        <SearchInput />
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-2">
        <NotificationButton />
        <UserButton />
      </div>
    </header>
  );
}

function SearchInput() {
  return (
    <label className="relative w-full max-w-xs cursor-text lg:max-w-sm">
      <span className="sr-only">Search</span>
      <Search
        className="
          pointer-events-none absolute left-3 top-1/2 -translate-y-1/2
          h-4 w-4 text-neutral-400 dark:text-neutral-500
        "
      />
      <input
        type="search"
        placeholder="Search…"
        className={cn(
          "w-full rounded-lg border border-neutral-200 bg-neutral-50 py-2 pl-9 pr-4 text-sm",
          "placeholder:text-neutral-400",
          "focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20",
          "dark:border-neutral-700 dark:bg-neutral-800 dark:placeholder:text-neutral-500",
          "dark:focus:border-blue-400",
        )}
      />
    </label>
  );
}

function NotificationButton() {
  return (
    <button
      type="button"
      aria-label="Notifications"
      className="
        relative rounded-lg p-2 text-neutral-500
        hover:bg-neutral-100 hover:text-neutral-900
        focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
        dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white
      "
    >
      <Bell className="h-5 w-5" />
      <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-red-500" />
    </button>
  );
}

function UserButton() {
  return (
    <button
      type="button"
      aria-label="User menu"
      className="
        flex items-center gap-2 rounded-lg p-1.5
        hover:bg-neutral-100
        focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500
        dark:hover:bg-neutral-800
      "
    >
      <span className="
        flex h-8 w-8 shrink-0 items-center justify-center rounded-full
        bg-blue-600 text-xs font-semibold text-white
      ">
        HR
      </span>

      <span className="
        hidden text-sm font-medium text-neutral-700
        dark:text-neutral-300 md:block
      ">
        Admin
      </span>
    </button>
  );
}
