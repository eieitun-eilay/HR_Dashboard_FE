import { getRequest, postRequest, type RequestConfig } from "@/common/utils/api_request";
import type { ApplicationLinkResponse } from "@/features/candidate/types";
import type { CandidateListItem } from "@/features/hr/types";

export function fetchCandidates(signal?: AbortSignal): Promise<CandidateListItem[]> {
  const config: RequestConfig = { signal };

  return getRequest<CandidateListItem[]>("/api/v1/candidates/", config);
}

export interface GenerateApplicationLinkRequest {
  candidate_id: number;
  role_id: number;
}

export function generateApplicationLink(
  payload: GenerateApplicationLinkRequest,
  signal?: AbortSignal,
): Promise<ApplicationLinkResponse> {
  const config: RequestConfig = { signal };

  return postRequest<ApplicationLinkResponse, GenerateApplicationLinkRequest>(
    "/api/v1/applications/generate-link",
    payload,
    config,
  );
}
