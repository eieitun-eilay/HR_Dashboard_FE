import { z } from "zod";

export const applicationStatusSchema = z.enum([
  "not_started",
  "in_progress",
  "completed",
]);

export const applicationCreateSchema = z.object({
  candidate_id: z.coerce.number().int(),
  role_id: z.coerce.number().int(),
});

export const applicationUpdateSchema = z.object({
  status: applicationStatusSchema.optional().nullable(),
  started_at: z.string().optional().nullable(),
  current_question: z.coerce.number().int().optional().nullable(),
  completed_at: z.string().optional().nullable(),
});

export type ApplicationStatusInput = z.infer<typeof applicationStatusSchema>;
export type ApplicationCreateInput = z.infer<typeof applicationCreateSchema>;
export type ApplicationUpdateInput = z.infer<typeof applicationUpdateSchema>;
