export interface AnswerCreate {
  question_id: number;
  answer_type: string;
  text_content?: string | null;
}

export interface AnswerUpdate {
  answer_type?: string | null;
  text_content?: string | null;
}

export interface AnswerResponse {
  id: number;
  application_id: number;
  question_id: number;
  answer_type: string;
  text_content: string | null;
  audio_path: string | null;
  created_at: string;
}
