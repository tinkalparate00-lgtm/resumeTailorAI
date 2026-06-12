import { z } from "zod";

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;

export const resumeUploadSchema = z.object({
  filename: z.string().min(1, "Filename is required"),
  filePath: z.string().min(1, "File path is required"),
  extractedText: z
    .string()
    .min(50, "Resume must contain at least 50 characters of text"),
});

export type ResumeUploadInput = z.infer<typeof resumeUploadSchema>;
