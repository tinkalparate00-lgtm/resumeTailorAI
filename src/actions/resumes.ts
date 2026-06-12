"use server";

import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/actions/auth";
import { resumeUploadSchema } from "@/validators/resume";
import * as resumeService from "@/services/database/resumes";
import type { ActionResult, Resume } from "@/types";

export async function uploadResumeAction(
  formData: FormData
): Promise<ActionResult<Resume>> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, error: "You must be logged in" };
  }

  const file = formData.get("file") as File | null;
  const extractedText = formData.get("extractedText") as string | null;

  if (!file || !extractedText) {
    return { success: false, error: "File and extracted text are required" };
  }

  const supabase = await createClient();
  const filePath = `${user.id}/${Date.now()}-${file.name}`;

  const { error: uploadError } = await supabase.storage
    .from("resumes")
    .upload(filePath, file);

  if (uploadError) {
    return { success: false, error: "Failed to upload file. Please try again." };
  }

  const parsed = resumeUploadSchema.safeParse({
    filename: file.name,
    filePath,
    extractedText,
  });

  if (!parsed.success) {
    await supabase.storage.from("resumes").remove([filePath]);
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid resume data" };
  }

  try {
    const resume = await resumeService.createResume(user.id, {
      filename: parsed.data.filename,
      file_path: parsed.data.filePath,
      extracted_text: parsed.data.extractedText,
    });
    return { success: true, data: resume };
  } catch {
    await supabase.storage.from("resumes").remove([filePath]);
    return { success: false, error: "Failed to save resume. Please try again." };
  }
}

export async function deleteResumeAction(
  resumeId: string
): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, error: "You must be logged in" };
  }

  try {
    await resumeService.deleteResume(user.id, resumeId);
    return { success: true };
  } catch {
    return { success: false, error: "Failed to delete resume" };
  }
}

export async function getResumesAction(): Promise<Resume[]> {
  const user = await getCurrentUser();
  if (!user) return [];
  return resumeService.getResumes(user.id);
}
