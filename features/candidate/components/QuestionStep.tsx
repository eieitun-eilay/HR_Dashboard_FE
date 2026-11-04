"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { cn } from "@/common/utils/cn";
import {
  ANSWER_TYPE_TEXT,
  candidateAnswerSchema,
  firstIssueMessage,
} from "@/features/candidate/schemas/answer";
import type { CandidateQuestionResponse } from "@/features/candidate/types";

import { CandidateButton } from "./CandidateButton";
import { NoticeBanner } from "./NoticeBanner";

const MAX_LENGTH = 5000;

interface QuestionStepProps {
  question: CandidateQuestionResponse;
  onSubmit: (text: string) => Promise<void>;
  isSubmitting: boolean;
  errorMessage: string | null;
}

export function QuestionStep({
  question,
  onSubmit,
  isSubmitting,
  errorMessage,
}: QuestionStepProps) {
  const [text, setText] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  const shownError = validationError ?? errorMessage;
  const remaining = MAX_LENGTH - text.length;

  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(event.target.value);
    if (validationError) setValidationError(null);
  };

  const handleSubmit = async () => {
    const parsed = candidateAnswerSchema.safeParse({
      question_id: question.question_id,
      answer_type: ANSWER_TYPE_TEXT,
      text_content: text,
    });

    if (!parsed.success) {
      setValidationError(firstIssueMessage(parsed.error));
      return;
    }

    setValidationError(null);
    try {
      await onSubmit(parsed.data.text_content ?? "");
      setText("");
    } catch {
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-blue-600 dark:text-blue-400">
          Question {question.question_number}
        </p>
        <h2 className="mt-1.5 text-base font-semibold leading-relaxed text-neutral-900 dark:text-white">
          {question.question_text}
        </h2>
      </div>

      <div>
        <label
          htmlFor={`answer-${question.question_id}`}
          className="sr-only"
        >
          Your answer
        </label>
        <textarea
          id={`answer-${question.question_id}`}
          value={text}
          onChange={handleChange}
          rows={8}
          maxLength={MAX_LENGTH}
          placeholder="Write your answer here…"
          disabled={isSubmitting}
          className={cn(
            "w-full resize-y rounded-xl border px-3.5 py-3 text-sm leading-relaxed",
            "bg-white text-neutral-900 placeholder:text-neutral-400",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
            "disabled:cursor-not-allowed disabled:opacity-60",
            shownError
              ? "border-red-300 dark:border-red-800/60"
              : "border-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100",
          )}
        />
        <p
          className={cn(
            "mt-1 text-right text-xs tabular-nums",
            remaining < 200 ? "text-amber-600" : "text-neutral-400",
          )}
        >
          {remaining} characters left
        </p>
      </div>

      {shownError && <NoticeBanner tone="error">{shownError}</NoticeBanner>}

      <CandidateButton
        onClick={handleSubmit}
        loading={isSubmitting}
        className="w-full sm:w-auto"
      >
        {isSubmitting ? (
          "Saving…"
        ) : (
          <>
            Submit answer
            <ArrowRight className="h-4 w-4" aria-hidden />
          </>
        )}
      </CandidateButton>
    </div>
  );
}
