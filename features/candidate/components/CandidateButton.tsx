"use client";

import { Loader2 } from "lucide-react";

import { cn } from "@/common/utils/cn";

type Variant = "primary" | "secondary";

interface CandidateButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
}

const VARIANTS: Record<Variant, string> = {
  primary: cn(
    "bg-blue-600 text-white hover:bg-blue-700",
    "focus-visible:ring-blue-500",
  ),
  secondary: cn(
    "border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50",
    "dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700",
    "focus-visible:ring-blue-500",
  ),
};

export function CandidateButton({
  variant = "primary",
  loading = false,
  disabled,
  className,
  children,
  ...rest
}: CandidateButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5",
        "text-sm font-semibold transition-colors",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-60",
        VARIANTS[variant],
        className,
      )}
      {...rest}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}
