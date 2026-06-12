import { z } from "zod";

export const jobDescriptionSchema = z.object({
  jobTitle: z.string().min(2, "Job title must be at least 2 characters"),
  company: z.string().min(2, "Company name must be at least 2 characters"),
  description: z
    .string()
    .min(50, "Job description must be at least 50 characters"),
});

export type JobDescriptionInput = z.infer<typeof jobDescriptionSchema>;
