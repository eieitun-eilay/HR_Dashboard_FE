import { z } from "zod";

export const evaluationCreateSchema = z.object({
  answer_id: z.coerce.number().int(),
  ai_score: z.coerce.number().int().min(1).max(4).optional().nullable(),
  ai_reasoning: z.string().optional().nullable(),
  final_score: z.coerce.number().int().min(1).max(4).optional().nullable(),
  override_reason: z.string().optional().nullable(),
  status: z.string().default("queued"),
});

export const evaluationUpdateSchema = z.object({
  ai_score: z.coerce.number().int().min(1).max(4).optional().nullable(),
  ai_reasoning: z.string().optional().nullable(),
  final_score: z.coerce.number().int().min(1).max(4).optional().nullable(),
  override_reason: z.string().optional().nullable(),
  status: z.string().optional().nullable(),
});

export type EvaluationCreateInput = z.infer<typeof evaluationCreateSchema>;
export type EvaluationUpdateInput = z.infer<typeof evaluationUpdateSchema>;
