import { z } from "zod";

export const createAnalysisSchema = z.object({
  resumeId: z.string().uuid("Invalid resume ID"),
  jobDescriptionId: z.string().uuid("Invalid job description ID"),
});

export const analysisResultSchema = z.object({
  score: z.number().min(0).max(100),
  matchedKeywords: z.array(z.string()),
  missingKeywords: z.array(z.string()),
  skillGaps: z.array(z.string()),
  suggestions: z.array(z.string()),
});

export const coverLetterSchema = z.object({
  resumeId: z.string().uuid("Invalid resume ID"),
  jobDescriptionId: z.string().uuid("Invalid job description ID"),
});

export const improveBulletsSchema = z.object({
  resumeId: z.string().uuid("Invalid resume ID"),
  jobDescriptionId: z.string().uuid("Invalid job description ID"),
});

export type CreateAnalysisInput = z.infer<typeof createAnalysisSchema>;
export type AnalysisResultOutput = z.infer<typeof analysisResultSchema>;
