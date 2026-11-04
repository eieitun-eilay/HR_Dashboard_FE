"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

import { getApiErrorMessage } from "@/common/utils/api_error";
import {
  CandidateCard,
  CandidateShell,
} from "@/features/candidate/components/CandidateShell";
import { InvalidLinkCard } from "@/features/candidate/components/InvalidLinkCard";
import { QuestionProgress } from "@/features/candidate/components/QuestionProgress";
import { QuestionStep } from "@/features/candidate/components/QuestionStep";
import { SessionIntro } from "@/features/candidate/components/SessionIntro";
import { SessionSkeleton } from "@/features/candidate/components/SessionSkeleton";
import {
  useCompleteApplication,
  useStartCandidateSession,
  useSubmitCandidateAnswer,
} from "@/features/candidate/hooks/useCandidateActions";
import { useCandidateSession } from "@/features/candidate/hooks/useCandidateSession";
import { ANSWER_TYPE_TEXT } from "@/features/candidate/schemas/answer";

export function CandidateSessionClient() {
  const router = useRouter();
  const params = useParams<{ token: string }>();
  const token = params?.token ?? "";
  const completePath = `/candidate/${encodeURIComponent(token)}/complete`;

  const {
    session,
    questions,
    answeredCount,
    currentQuestion,
    allAnswered,
    isLoading,
    isError,
    error,
    refetch,
  } = useCandidateSession(token);

  const start = useStartCandidateSession(token);
  const submit = useSubmitCandidateAnswer(token);
  const complete = useCompleteApplication(token);

  const applicationId = session?.application_id;
  const { mutate: completeApplication, isPending: isCompleting, isSuccess: isCompleteDone } = complete;

  useEffect(() => {
    if (!session || session.status !== "in_progress") return;
    if (!allAnswered || applicationId == null) return;
    if (isCompleting || isCompleteDone) return;
    completeApplication(applicationId);
  }, [session, allAnswered, applicationId, isCompleting, isCompleteDone, completeApplication]);

  useEffect(() => {
    if (!token) return;
    if (isCompleteDone || session?.status === "completed") {
      router.replace(completePath);
    }
  }, [isCompleteDone, session?.status, router, token, completePath]);

  const handleStart = () => start.mutate();

  const handleSubmit = async (text: string) => {
    if (!currentQuestion) return;
    await submit.mutateAsync({
      question_id: currentQuestion.question_id,
      answer_type: ANSWER_TYPE_TEXT,
      text_content: text,
    });
  };

  if (isLoading) {
    return (
      <CandidateShell>
        <CandidateCard>
          <SessionSkeleton />
        </CandidateCard>
      </CandidateShell>
    );
  }

  if (isError && !session) {
    return (
      <CandidateShell>
        <CandidateCard>
          <InvalidLinkCard
            message={getApiErrorMessage(
              error,
              "We couldn’t verify this invitation link.",
            )}
            onRetry={() => void refetch()}
            isRetrying={false}
          />
        </CandidateCard>
      </CandidateShell>
    );
  }

  if (!session || session.status === "completed") {
    return (
      <CandidateShell>
        <CandidateCard>
          <SessionSkeleton />
        </CandidateCard>
      </CandidateShell>
    );
  }

  if (session.status === "not_started") {
    return (
      <CandidateShell>
        <CandidateCard>
          <SessionIntro
            candidateName={session.candidate_name}
            roleTitle={session.role_title}
            questionCount={questions.length}
            onStart={handleStart}
            isStarting={start.isPending}
            errorMessage={
              start.error
                ? getApiErrorMessage(start.error, "Couldn’t start the assessment.")
                : null
            }
          />
        </CandidateCard>
      </CandidateShell>
    );
  }

  if (complete.isPending || (!currentQuestion && allAnswered)) {
    return (
      <CandidateShell>
        <CandidateCard>
          <div className="space-y-3 text-center">
            <h1 className="text-lg font-semibold text-neutral-900 dark:text-white">
              Submitting your answers…
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Wrapping things up. This will only take a moment.
            </p>
          </div>
        </CandidateCard>
      </CandidateShell>
    );
  }

  if (!currentQuestion) {
    return (
      <CandidateShell>
        <CandidateCard>
          <SessionSkeleton />
        </CandidateCard>
      </CandidateShell>
    );
  }

  return (
    <CandidateShell>
      <CandidateCard className="space-y-6">
        <QuestionProgress
          questions={questions}
          activeQuestionId={currentQuestion.question_id}
          answeredCount={answeredCount}
        />
        <QuestionStep
          key={currentQuestion.question_id}
          question={currentQuestion}
          onSubmit={handleSubmit}
          isSubmitting={submit.isPending}
          errorMessage={
            submit.error
              ? getApiErrorMessage(submit.error, "Couldn’t save your answer.")
              : null
          }
        />
      </CandidateCard>
    </CandidateShell>
  );
}
