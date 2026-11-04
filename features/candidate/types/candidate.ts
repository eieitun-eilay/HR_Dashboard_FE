export interface CandidateCreate {
  full_name: string;
  email?: string | null;
  phone?: string | null;
}

export interface CandidateUpdate {
  full_name?: string | null;
  email?: string | null;
  phone?: string | null;
}

export interface CandidateResponse {
  id: number;
  full_name: string;
  email: string | null;
  phone: string | null;
  created_at: string;
}
