"use client";

import { useParams } from "next/navigation";

import { getApiErrorMessage } from "@/common/utils/api_error";
import {
  CandidateCard,
  CandidateShell,
} from "@/features/candidate/components/CandidateShell";
import { InvalidLinkCard } from "@/features/candidate/components/InvalidLinkCard";
import { SessionFinished } from "@/features/candidate/components/SessionFinished";
import { SessionSkeleton } from "@/features/candidate/components/SessionSkeleton";
import { useCandidateSession } from "@/features/candidate/hooks/useCandidateSession";

export function CandidateCompleteClient() {
  const params = useParams<{ token: string }>();
  const token = params?.token ?? "";
  const { session, questions, isLoading, isError, error, refetch } =
    useCandidateSession(token);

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

  return (
    <CandidateShell>
      <CandidateCard>
        <SessionFinished
          candidateName={session?.candidate_name}
          roleTitle={session?.role_title}
          questionCount={questions.length}
        />
      </CandidateCard>
    </CandidateShell>
  );
}
