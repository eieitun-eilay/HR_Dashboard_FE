import {
  getRequest,
  patchRequest,
  postRequest,
  type RequestConfig,
} from "@/common/utils/api_request";
import type {
  AnswerResponse,
  ApplicationResponse,
  ApplicationUpdate,
  CandidateSessionResponse,
} from "@/features/candidate/types";

const API = "/api/v1";

export interface SubmitCandidateAnswerRequest {
  question_id: number;
  answer_type: string;
  text_content?: string | null;
}

export function fetchCandidateSession(
  token: string,
  signal?: AbortSignal,
): Promise<CandidateSessionResponse> {
  const config: RequestConfig = { signal };

  return getRequest<CandidateSessionResponse>(
    `${API}/applications/candidate/${encodeURIComponent(token)}`,
    config,
  );
}

export function startCandidateSession(
  token: string,
  signal?: AbortSignal,
): Promise<CandidateSessionResponse> {
  const config: RequestConfig = { signal };

  return postRequest<CandidateSessionResponse, null>(
    `${API}/applications/candidate/${encodeURIComponent(token)}/start`,
    null,
    config,
  );
}

export function submitCandidateAnswer(
  token: string,
  payload: SubmitCandidateAnswerRequest,
  signal?: AbortSignal,
): Promise<AnswerResponse> {
  const config: RequestConfig = { signal };

  return postRequest<AnswerResponse, SubmitCandidateAnswerRequest>(
    `${API}/answers/candidate/${encodeURIComponent(token)}`,
    payload,
    config,
  );
}

export function completeApplication(
  applicationId: number,
  signal?: AbortSignal,
): Promise<ApplicationResponse> {
  const payload: ApplicationUpdate = {
    status: "completed",
    completed_at: new Date().toISOString(),
  };
  const config: RequestConfig = { signal };

  return patchRequest<ApplicationResponse, ApplicationUpdate>(
    `${API}/applications/${applicationId}`,
    payload,
    config,
  );
}
