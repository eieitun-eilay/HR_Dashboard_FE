"use client";

import { CheckCircle2 } from "lucide-react";

import { cn } from "@/common/utils/cn";

interface SessionFinishedProps {
  candidateName?: string;
  roleTitle?: string;
  questionCount?: number;
}

export function SessionFinished({
  candidateName,
  roleTitle,
  questionCount,
}: SessionFinishedProps) {
  return (
    <div className="space-y-6 text-center">
      <div className="flex flex-col items-center gap-3">
        <span
          className={cn(
            "flex h-14 w-14 items-center justify-center rounded-full",
            "bg-emerald-50 text-emerald-600",
            "dark:bg-emerald-950/50 dark:text-emerald-400",
          )}
          aria-hidden
        >
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-white sm:text-2xl">
          All answers submitted
        </h1>
        <p className="max-w-md text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          Thanks for taking the time to complete this assessment.
          {candidateName ? `, ${candidateName}` : ""}. The recruiting team will
          review your responses and be in touch.
        </p>
      </div>

      {(roleTitle || typeof questionCount === "number") && (
        <dl className="mx-auto grid max-w-sm gap-3 text-left sm:grid-cols-2">
          {roleTitle && (
            <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-800/40">
              <dt className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Role
              </dt>
              <dd className="mt-1 truncate text-sm font-semibold text-neutral-900 dark:text-white">
                {roleTitle}
              </dd>
            </div>
          )}
          {typeof questionCount === "number" && (
            <div className="rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 dark:border-neutral-800 dark:bg-neutral-800/40">
              <dt className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Questions answered
              </dt>
              <dd className="mt-1 text-sm font-semibold text-neutral-900 dark:text-white">
                {questionCount}
              </dd>
            </div>
          )}
        </dl>
      )}
    </div>
  );
}
