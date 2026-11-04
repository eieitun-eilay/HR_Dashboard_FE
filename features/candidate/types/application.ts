import type { CandidateQuestionResponse } from "./question";

export type ApplicationStatus = "not_started" | "in_progress" | "completed";

export interface ApplicationCreate {
  candidate_id: number;
  role_id: number;
}

export interface ApplicationUpdate {
  status?: ApplicationStatus | null;
  started_at?: string | null;
  current_question?: number | null;
  completed_at?: string | null;
}

export interface ApplicationResponse {
  id: number;
  candidate_id: number;
  role_id: number;
  invitation_generated_at: string | null;
  status: ApplicationStatus;
  started_at: string | null;
  current_question: number;
  completed_at: string | null;
  created_at: string;
}

export interface ApplicationLinkResponse {
  application_id: number;
  candidate_name: string;
  role_title: string;
  candidate_url: string;
  status: ApplicationStatus;
}

export interface CandidateSessionResponse {
  application_id: number;
  candidate_name: string;
  role_title: string;
  status: ApplicationStatus;
  started_at: string | null;
  current_question: number;
  questions: CandidateQuestionResponse[];
}
