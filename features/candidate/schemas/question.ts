import { z } from "zod";

export const questionCreateSchema = z.object({
  role_id: z.coerce.number().int(),
  question_number: z.coerce.number().int(),
  question_text: z.string().min(1),
  grading_guide: z.string().min(1),
});

export const questionUpdateSchema = z.object({
  role_id: z.coerce.number().int().optional().nullable(),
  question_number: z.coerce.number().int().optional().nullable(),
  question_text: z.string().min(1).optional().nullable(),
  grading_guide: z.string().min(1).optional().nullable(),
});

export type QuestionCreateInput = z.infer<typeof questionCreateSchema>;
export type QuestionUpdateInput = z.infer<typeof questionUpdateSchema>;
