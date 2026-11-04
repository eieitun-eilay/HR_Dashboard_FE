import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/common/utils/cn";

function getPageRange(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages: (number | "ellipsis")[] = [];
  pages.push(1);
  if (current > 3) pages.push("ellipsis");
  const start = Math.max(2, current - 1);
  const end   = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (current < total - 2) pages.push("ellipsis");
  if (total > 1) pages.push(total);

  return pages;
}

const BASE_BTN = cn(
  "flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-sm font-medium",
  "transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
);

const OUTLINED_BTN = cn(
  BASE_BTN,
  "border border-neutral-200 bg-white text-neutral-600",
  "hover:bg-neutral-50",
  "dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700",
);

const OUTLINED_BTN_DISABLED = cn(
  OUTLINED_BTN,
  "cursor-not-allowed opacity-40 hover:bg-white dark:hover:bg-neutral-800",
);

const ACTIVE_BTN = cn(BASE_BTN, "bg-blue-600 text-white");

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = getPageRange(currentPage, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className={cn("flex items-center gap-1", className)}
    >
      <button
        type="button"
        aria-label="Previous page"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={currentPage === 1 ? OUTLINED_BTN_DISABLED : OUTLINED_BTN}
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {pages.map((p, i) =>
        p === "ellipsis" ? (
          <span
            key={`e-${i}`}
            aria-hidden
            className="flex h-8 w-8 items-center justify-center text-sm text-neutral-400 dark:text-neutral-500"
          >
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            aria-current={p === currentPage ? "page" : undefined}
            onClick={() => onPageChange(p)}
            className={p === currentPage ? ACTIVE_BTN : OUTLINED_BTN}
          >
            {p}
          </button>
        ),
      )}

      <button
        type="button"
        aria-label="Next page"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className={currentPage === totalPages ? OUTLINED_BTN_DISABLED : OUTLINED_BTN}
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
