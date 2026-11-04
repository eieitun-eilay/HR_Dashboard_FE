"use client";

import { Link2Off, RefreshCw } from "lucide-react";

import { CandidateButton } from "./CandidateButton";

interface InvalidLinkCardProps {
  message: string;
  onRetry: () => void;
  isRetrying: boolean;
}

export function InvalidLinkCard({
  message,
  onRetry,
  isRetrying,
}: InvalidLinkCardProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3">
        <span
          className={
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full " +
            "bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400"
          }
          aria-hidden
        >
          <Link2Off className="h-5 w-5" />
        </span>
        <div>
          <h1 className="text-lg font-semibold text-neutral-900 dark:text-white">
            This link doesn&apos;t work anymore
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            {message}
          </p>
        </div>
      </div>

      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        Invitation links are unique to you and to one role. If this looks like a
        mistake, ask the recruiting team to generate a fresh link.
      </p>

      <CandidateButton variant="secondary" onClick={onRetry} loading={isRetrying}>
        {isRetrying ? (
          "Checking…"
        ) : (
          <>
            <RefreshCw className="h-4 w-4" aria-hidden />
            Try again
          </>
        )}
      </CandidateButton>
    </div>
  );
}
