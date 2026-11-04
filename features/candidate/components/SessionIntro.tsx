"use client";

import { ClipboardList, Target, UserRound } from "lucide-react";

import { CandidateButton } from "./CandidateButton";
import { NoticeBanner } from "./NoticeBanner";

interface SessionIntroProps {
  candidateName: string;
  roleTitle: string;
  questionCount: number;
  onStart: () => void;
  isStarting: boolean;
  errorMessage: string | null;
}

export function SessionIntro({
  candidateName,
  roleTitle,
  questionCount,
  onStart,
  isStarting,
  errorMessage,
}: SessionIntroProps) {
  const facts = [
    { icon: UserRound, label: "Candidate", value: candidateName || "—" },
    { icon: Target, label: "Role", value: roleTitle || "—" },
    {
      icon: ClipboardList,
      label: "Questions",
      value: questionCount === 1 ? "1 question" : `${questionCount} questions`,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-neutral-900 dark:text-white sm:text-2xl">
          Your interview assessment
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          Answer each question in your own words. Your progress is saved as you
          go, so you can come back to this link if you need a break.
        </p>
      </div>

      <dl className="grid gap-3 sm:grid-cols-3">
        {facts.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className={
              "rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 " +
              "dark:border-neutral-800 dark:bg-neutral-800/40"
            }
          >
            <dt className="flex items-center gap-1.5 text-xs font-medium text-neutral-500 dark:text-neutral-400">
              <Icon className="h-3.5 w-3.5" aria-hidden />
              {label}
            </dt>
            <dd className="mt-1 truncate text-sm font-semibold text-neutral-900 dark:text-white">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      {errorMessage && (
        <NoticeBanner tone="error">{errorMessage}</NoticeBanner>
      )}

      <CandidateButton
        onClick={onStart}
        loading={isStarting}
        className="w-full sm:w-auto"
      >
        {isStarting ? "Starting…" : "Start to Answer the Question"}
      </CandidateButton>
    </div>
  );
}
