"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Link2,
  Loader2,
  RefreshCw,
  X,
} from "lucide-react";

import { getApiErrorMessage } from "@/common/utils/api_error";
import { generateApplicationLink } from "@/features/hr/services/candidates.service";
import type { ApplicationLinkResponse } from "@/features/candidate/types";

type Phase = "loading" | "success" | "error";

interface InviteLinkButtonProps {
  candidateId: number;
  roleId: number;
  candidateName?: string;
}

function Trigger({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 " +
        "text-xs font-medium transition-colors focus:outline-none " +
        "focus-visible:ring-2 focus-visible:ring-blue-500 " +
        "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 " +
        "dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
      }
    >
      <Link2 className="h-3.5 w-3.5" />
      Generate Link
    </button>
  );
}

export function InviteLinkButton({
  candidateId,
  roleId,
  candidateName,
}: InviteLinkButtonProps) {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>("loading");
  const [result, setResult] = useState<ApplicationLinkResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const callApi = async () => {
    if (!roleId) {
      setErrorMsg("No role assigned to this candidate.");
      setPhase("error");
      return;
    }
    setPhase("loading");
    setErrorMsg(null);
    setResult(null);
    setCopied(false);
    try {
      const data = await generateApplicationLink({
        candidate_id: candidateId,
        role_id: roleId,
      });
      setResult(data);
      setPhase("success");
    } catch (err) {
      setErrorMsg(getApiErrorMessage(err, "Failed to generate invite link."));
      setPhase("error");
    }
  };

  useEffect(() => {
    if (open) void callApi();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleCopy = async () => {
    if (!result?.candidate_url) return;
    try {
      await navigator.clipboard.writeText(result.candidate_url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleGoToLink = () => {
    if (!result?.candidate_url) return;
    setOpen(false);
    try {
      const url = new URL(result.candidate_url);
      if (url.origin === window.location.origin) {
        router.push(url.pathname + url.search + url.hash);
        return;
      }
    } catch {
    }
    window.open(result.candidate_url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <Trigger onClick={() => setOpen(true)} />

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="invite-link-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-neutral-900/50 backdrop-blur-sm"
          />

          <div className="relative w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-5 shadow-xl dark:border-neutral-700 dark:bg-neutral-900">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h2
                  id="invite-link-title"
                  className="text-base font-semibold text-neutral-900 dark:text-white"
                >
                  Invite Link
                </h2>
                <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                  {candidateName ? (
                    <>
                      For{" "}
                      <span className="font-medium text-neutral-700 dark:text-neutral-200">
                        {candidateName}
                      </span>
                    </>
                  ) : (
                    <>Candidate ID: {candidateId}</>
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="rounded-lg p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {phase === "loading" && (
              <div className="flex flex-col items-center gap-3 py-8">
                <Loader2 className="h-7 w-7 animate-spin text-blue-600" />
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Generating link…
                </p>
              </div>
            )}

            {phase === "error" && (
              <div className="space-y-4">
                <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-3 py-3 dark:border-red-800/60 dark:bg-red-950/40">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                  <p className="text-sm text-red-700 dark:text-red-300">
                    {errorMsg ?? "Failed to generate invite link."}
                  </p>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className={
                      "inline-flex items-center rounded-lg border px-3 py-2 text-sm font-medium " +
                      "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 " +
                      "dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700 " +
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    }
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={callApi}
                    className={
                      "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium " +
                      "bg-blue-600 text-white hover:bg-blue-700 " +
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    }
                  >
                    <RefreshCw className="h-4 w-4" />
                    Retry
                  </button>
                </div>
              </div>
            )}

            {phase === "success" && result && (
              <div className="space-y-4">
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-800/60 dark:bg-emerald-950/40">
                  <div className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                    <Check className="h-4 w-4" />
                    Link generated
                  </div>
                  <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
                    <dt className="text-neutral-500 dark:text-neutral-400">
                      Candidate
                    </dt>
                    <dd className="font-medium text-neutral-900 dark:text-white">
                      {result.candidate_name}
                    </dd>
                    <dt className="text-neutral-500 dark:text-neutral-400">
                      Role
                    </dt>
                    <dd className="font-medium text-neutral-900 dark:text-white">
                      {result.role_title}
                    </dd>
                    <dt className="text-neutral-500 dark:text-neutral-400">
                      Status
                    </dt>
                    <dd className="font-medium text-neutral-900 dark:text-white capitalize">
                      {result.status.replace(/_/g, " ")}
                    </dd>
                  </dl>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-neutral-700 dark:text-neutral-200">
                    Invite URL
                  </label>
                  <div className="flex items-stretch gap-2">
                    <input
                      readOnly
                      value={result.candidate_url}
                      onFocus={(e) => e.currentTarget.select()}
                      className={
                        "min-w-0 flex-1 rounded-lg border px-3 py-2 text-xs " +
                        "bg-neutral-50 text-neutral-800 " +
                        "border-neutral-200 dark:border-neutral-700 " +
                        "dark:bg-neutral-800 dark:text-neutral-100"
                      }
                    />
                    <button
                      type="button"
                      onClick={handleCopy}
                      aria-label="Copy invite URL"
                      className={
                        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium " +
                        "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 " +
                        (copied
                          ? "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                          : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700")
                      }
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className={
                      "inline-flex items-center rounded-lg border px-3 py-2 text-sm font-medium " +
                      "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 " +
                      "dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700 " +
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    }
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={handleGoToLink}
                    className={
                      "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium " +
                      "bg-blue-600 text-white hover:bg-blue-700 " +
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    }
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open link
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
