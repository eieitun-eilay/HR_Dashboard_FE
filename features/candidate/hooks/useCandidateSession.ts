import { useCommonGetQuery } from "@/common/hooks/useCommonGetQuery";
import { fetchCandidateSession } from "@/features/candidate/services/session.service";
import type { CandidateSessionResponse } from "@/features/candidate/types";

export function candidateSessionKey(token: string) {
  return ["candidate", "session", token] as const;
}

export function useCandidateSession(token: string) {
  const query = useCommonGetQuery<CandidateSessionResponse>({
    queryKey: candidateSessionKey(token),
    queryFn: ({ signal }) => fetchCandidateSession(token, signal),
    enabled: Boolean(token),
    options: {
      staleTime: 0,
      retry: 0,
    },
  });

  const questions = query.data?.questions ?? [];
  const answeredCount = questions.filter((q) => q.answered).length;

  return {
    session: query.data,
    questions,
    answeredCount,
    currentQuestion:
      questions.find((q) => !q.answered) ?? null,
    allAnswered: questions.length > 0 && answeredCount === questions.length,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
