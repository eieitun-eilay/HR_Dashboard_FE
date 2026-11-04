import type { LucideIcon } from "lucide-react";
import { cn } from "@/common/utils/cn";

                                                              

export type ActivityTone =
  | "blue"
  | "green"
  | "amber"
  | "red"
  | "purple"
  | "neutral";

export interface ActivityItemProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  tone?: ActivityTone;
  timestamp?: string;
  className?: string;
}



const ICON_TONES: Record<ActivityTone, string> = {
  blue:   "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400",
  green:  "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400",
  amber:  "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400",
  red:    "bg-red-50 text-red-600 dark:bg-red-950/60 dark:text-red-400",
  purple: "bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400",
  neutral:"bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400",
};


export function ActivityItem({
  title,
  description,
  icon: Icon,
  tone = "neutral",
  timestamp,
  className,
}: ActivityItemProps) {
  return (
    <li
      className={cn(
        "flex items-start gap-3 px-4 py-3.5 transition-colors",
        "hover:bg-neutral-50 dark:hover:bg-neutral-800/40",
        className
      )}
    >
      {Icon && (
        <span
          className={cn(
            "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
            ICON_TONES[tone]
          )}
        >
          <Icon className="h-4 w-4" />
        </span>
      )}

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-neutral-900 dark:text-white">
          {title}
        </p>
        {description && (
          <p className="mt-0.5 truncate text-xs text-neutral-500 dark:text-neutral-400">
            {description}
          </p>
        )}
      </div>

      {timestamp && (
        <span className="shrink-0 self-center whitespace-nowrap text-xs text-neutral-400 dark:text-neutral-500">
          {timestamp}
        </span>
      )}
    </li>
  );
}



export interface ActivityListProps {
  children: React.ReactNode;
  className?: string;
}


export function ActivityList({ children, className }: ActivityListProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-neutral-200 bg-white",
        "dark:border-neutral-800 dark:bg-neutral-900",
        className
      )}
    >
      <ul className="divide-y divide-neutral-100 dark:divide-neutral-800">
        {children}
      </ul>
    </div>
  );
}
