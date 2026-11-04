export interface QuestionCreate {
  role_id: number;
  question_number: number;
  question_text: string;
  grading_guide: string;
}

export interface QuestionUpdate {
  role_id?: number | null;
  question_number?: number | null;
  question_text?: string | null;
  grading_guide?: string | null;
}

export interface QuestionResponse {
  id: number;
  role_id: number;
  question_number: number;
  question_text: string;
  grading_guide: string;
}

export interface CandidateQuestionResponse {
  question_id: number;
  question_number: number;
  question_text: string;
  answered: boolean;
}
