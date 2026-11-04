export interface EvaluationCreate {
  answer_id: number;
  ai_score?: number | null;
  ai_reasoning?: string | null;
  final_score?: number | null;
  override_reason?: string | null;
  status?: string;
}

export interface EvaluationUpdate {
  ai_score?: number | null;
  ai_reasoning?: string | null;
  final_score?: number | null;
  override_reason?: string | null;
  status?: string | null;
}

export interface EvaluationResponse {
  id: number;
  answer_id: number;
  ai_score: number | null;
  ai_reasoning: string | null;
  final_score: number | null;
  override_reason: string | null;
  status: string;
  created_at: string;
}
