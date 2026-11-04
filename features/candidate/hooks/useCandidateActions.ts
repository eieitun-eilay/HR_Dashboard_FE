import { useQueryClient } from "@tanstack/react-query";

import { useCommonMutation } from "@/common/hooks/useCommonMutation";
import {
  completeApplication,
  startCandidateSession,
  submitCandidateAnswer,
  type SubmitCandidateAnswerRequest,
} from "@/features/candidate/services/session.service";
import type {
  AnswerResponse,
  ApplicationResponse,
  CandidateSessionResponse,
} from "@/features/candidate/types";
import { candidateSessionKey } from "./useCandidateSession";

export function useStartCandidateSession(token: string) {
  const queryClient = useQueryClient();

  return useCommonMutation<void, CandidateSessionResponse>({
    mutationKey: ["candidate", "start", token],
    mutationFn: () => startCandidateSession(token),
    onSuccess: (session) => {
      queryClient.setQueryData(candidateSessionKey(token), session);
    },
  });
}

export function useSubmitCandidateAnswer(token: string) {
  const queryClient = useQueryClient();

  return useCommonMutation<SubmitCandidateAnswerRequest, AnswerResponse>({
    mutationKey: ["candidate", "answer", token],
    mutationFn: (payload) => submitCandidateAnswer(token, payload),

    onSuccess: (answer, payload) => {
      queryClient.setQueryData<CandidateSessionResponse | undefined>(
        candidateSessionKey(token),
        (previous) => {
          if (!previous) return previous;

          return {
            ...previous,
            status:
              previous.status === "not_started"
                ? "in_progress"
                : previous.status,
            current_question: previous.current_question,
            questions: previous.questions.map((question) =>
              question.question_id === payload.question_id
                ? { ...question, answered: true }
                : question,
            ),
          };
        },
      );

      queryClient.invalidateQueries({
        queryKey: ["hr", "candidates"],
        exact: true,
      });
    },
  });
}

export function useCompleteApplication(token: string) {
  const queryClient = useQueryClient();

  return useCommonMutation<number, ApplicationResponse>({
    mutationKey: ["candidate", "complete", token],
    mutationFn: (applicationId) => completeApplication(applicationId),

    onSuccess: (application, applicationId) => {
      queryClient.setQueryData<CandidateSessionResponse | undefined>(
        candidateSessionKey(token),
        (previous) =>
          previous
            ? {
                ...previous,
                application_id: application.id ?? applicationId,
                status: application.status,
              }
            : previous,
      );

      queryClient.invalidateQueries({
        queryKey: candidateSessionKey(token),
      });
      queryClient.invalidateQueries({
        queryKey: ["hr", "candidates"],
        exact: true,
      });
    },
  });
}
