import { z } from "zod";

export const answerCreateSchema = z.object({
  question_id: z.coerce.number().int(),
  answer_type: z.string().min(1),
  text_content: z.string().optional().nullable(),
});

export const answerUpdateSchema = z.object({
  answer_type: z.string().min(1).optional().nullable(),
  text_content: z.string().optional().nullable(),
});

export type AnswerCreateInput = z.infer<typeof answerCreateSchema>;
export type AnswerUpdateInput = z.infer<typeof answerUpdateSchema>;

export const ANSWER_TYPE_TEXT = "text";

export const candidateAnswerSchema = z.object({
  question_id: z.coerce.number().int(),
  answer_type: z.string().min(1),
  text_content: z
    .string()
    .trim()
    .min(1, "Please write your answer before submitting.")
    .max(
      5000,
      "Your answer is too long. Please keep it under 5000 characters.",
    ),
});

export type CandidateAnswerInput = z.infer<typeof candidateAnswerSchema>;

export function firstIssueMessage(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Please check your answer.";
}
