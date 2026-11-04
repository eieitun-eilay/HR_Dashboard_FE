import { cn } from "@/common/utils/cn";

export type BadgeTone =
  | "blue"
  | "green"
  | "amber"
  | "red"
  | "purple"
  | "neutral";

const TONE_STYLES: Record<BadgeTone, string> = {
  blue:    "bg-blue-50    text-blue-700    ring-blue-200    dark:bg-blue-950/50    dark:text-blue-400    dark:ring-blue-800/40",
  green:   "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-400 dark:ring-emerald-800/40",
  amber:   "bg-amber-50   text-amber-700   ring-amber-200   dark:bg-amber-950/50   dark:text-amber-400   dark:ring-amber-800/40",
  red:     "bg-red-50     text-red-700     ring-red-200     dark:bg-red-950/50     dark:text-red-400     dark:ring-red-800/40",
  purple:  "bg-purple-50  text-purple-700  ring-purple-200  dark:bg-purple-950/50  dark:text-purple-400  dark:ring-purple-800/40",
  neutral: "bg-neutral-100 text-neutral-600 ring-neutral-200 dark:bg-neutral-800   dark:text-neutral-400 dark:ring-neutral-700/40",
};

export interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
  className?: string;
}

export function StatusBadge({
  label,
  tone = "neutral",
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5",
        "text-xs font-medium ring-1 ring-inset whitespace-nowrap",
        TONE_STYLES[tone],
        className,
      )}
    >
      {label}
    </span>
  );
}
