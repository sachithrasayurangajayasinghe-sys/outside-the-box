import { z } from "zod";

export const organizeThoughtRequestSchema = z
  .object({
    originalThought: z
      .string()
      .min(1, "A thought is required.")
      .max(1000, "The thought must be 1,000 characters or fewer.")
      .refine((value) => value.trim().length > 0, "A thought is required."),
  })
  .strict();

export const organizedThoughtSchema = z
  .object({
    title: z.string().min(1).max(80),
    cleanedUpThought: z.string().min(1).max(1500),
    oneNextStep: z.string().min(1).max(300),
  })
  .strict();

export const organizeThoughtResponseSchema = z
  .object({
    result: organizedThoughtSchema,
    source: z.enum(["openai", "mock"]),
  })
  .strict();
