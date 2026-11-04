import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/common/utils/cn";

export type StatCardTone = "blue" | "green" | "amber" | "red" | "neutral";

export interface StatCardProps {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  tone?: StatCardTone;
  subtitle?: string;
  href?: string;
  className?: string;
}

const TONE_STYLES: Record<StatCardTone, string> = {
  blue:     "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400",
  green:    "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400",
  amber:    "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400",
  red:      "bg-red-50 text-red-600 dark:bg-red-950/60 dark:text-red-400",
  neutral:  "bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300",
};

export function StatCard({
  label,
  value,
  icon: Icon,
  tone = "neutral",
  subtitle,
  href,
  className,
}: StatCardProps) {
  const body = (
    <>
      <div className="flex items-center gap-3">
        {Icon && (
          <span
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
              TONE_STYLES[tone]
            )}
          >
            <Icon className="h-[18px] w-[18px]" />
          </span>
        )}
        <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
          {label}
        </span>
      </div>

      <p className="text-3xl font-bold leading-none text-neutral-900 dark:text-white">
        {value}
      </p>

      {subtitle && (
        <p className="text-xs text-neutral-400 dark:text-neutral-500">{subtitle}</p>
      )}
    </>
  );

  const baseCls = cn(
    "flex flex-col gap-4 rounded-xl border border-neutral-200 bg-white p-5",
    "dark:border-neutral-800 dark:bg-neutral-900",
    className
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cn(
          baseCls,
          "transition-shadow hover:border-neutral-300 hover:shadow-sm",
          "dark:hover:border-neutral-700",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        )}
      >
        {body}
      </Link>
    );
  }

  return <div className={baseCls}>{body}</div>;
}