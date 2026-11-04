import { AlertCircle, Check, Info } from "lucide-react";

import { cn } from "@/common/utils/cn";

type Tone = "error" | "success" | "info";

interface NoticeBannerProps {
  tone: Tone;
  children: React.ReactNode;
  className?: string;
}

const TONES: Record<Tone, string> = {
  error: cn(
    "border-red-200 bg-red-50 text-red-700",
    "dark:border-red-800/60 dark:bg-red-950/40 dark:text-red-300",
  ),
  success: cn(
    "border-emerald-200 bg-emerald-50 text-emerald-700",
    "dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300",
  ),
  info: cn(
    "border-blue-200 bg-blue-50 text-blue-700",
    "dark:border-blue-800/60 dark:bg-blue-950/40 dark:text-blue-300",
  ),
};

const ICONS: Record<Tone, React.ComponentType<{ className?: string }>> = {
  error: AlertCircle,
  success: Check,
  info: Info,
};

export function NoticeBanner({
  tone,
  children,
  className,
}: NoticeBannerProps) {
  const Icon = ICONS[tone];

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-sm",
        TONES[tone],
        className,
      )}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <div className="min-w-0 break-words">{children}</div>
    </div>
  );
}
