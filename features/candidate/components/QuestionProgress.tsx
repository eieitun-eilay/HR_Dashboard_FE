"use client";

import { Check } from "lucide-react";

import { cn } from "@/common/utils/cn";
import type { CandidateQuestionResponse } from "@/features/candidate/types";

interface QuestionProgressProps {
  questions: CandidateQuestionResponse[];
  activeQuestionId: number | null;
  answeredCount: number;
}

export function QuestionProgress({
  questions,
  activeQuestionId,
  answeredCount,
}: QuestionProgressProps) {
  const total = questions.length;
  const percent = total === 0 ? 0 : Math.round((answeredCount / total) * 100);
  const position = Math.min(answeredCount + 1, Math.max(total, 1));

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
          Question {position} of {total}
        </p>
        <p className="text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
          {answeredCount} / {total} answered
        </p>
      </div>

      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={answeredCount}
        aria-label="Assessment progress"
        className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800"
      >
        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ol className="flex flex-wrap gap-1.5">
        {questions.map((question) => {
          const isActive = question.question_id === activeQuestionId;
          const state = question.answered
            ? "answered"
            : isActive
              ? "current"
              : "upcoming";

          return (
            <li
              key={question.question_id}
              aria-current={isActive ? "step" : undefined}
              title={`Question ${question.question_number} — ${state}`}
              className={cn(
                "flex h-6 min-w-6 items-center justify-center rounded-full px-1.5",
                "text-[11px] font-semibold tabular-nums ring-1 ring-inset",
                state === "answered" &&
                  "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-400 dark:ring-emerald-800/40",
                state === "current" && "bg-blue-600 text-white ring-blue-600",
                state === "upcoming" &&
                  "bg-white text-neutral-400 ring-neutral-200 dark:bg-neutral-800 dark:text-neutral-500 dark:ring-neutral-700",
              )}
            >
              {question.answered ? (
                <Check className="h-3 w-3" aria-hidden />
              ) : (
                question.question_number
              )}
              <span className="sr-only">
                {`Question ${question.question_number} (${state})`}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
