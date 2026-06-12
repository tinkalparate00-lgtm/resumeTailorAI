import { createClient } from "@/lib/supabase/server";
import type { Resume } from "@/types";

export async function getResumes(userId: string): Promise<Resume[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("resumes")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw new Error("Failed to fetch resumes");
  return data ?? [];
}

export async function getResumeById(
  userId: string,
  resumeId: string
): Promise<Resume | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("resumes")
    .select("*")
    .eq("id", resumeId)
    .eq("user_id", userId)
    .single();

  if (error) return null;
  return data;
}

export async function createResume(
  userId: string,
  resume: { filename: string; file_path: string; extracted_text: string }
): Promise<Resume> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("resumes")
    .insert({ user_id: userId, ...resume })
    .select()
    .single();

  if (error) throw new Error("Failed to save resume");
  return data;
}

export async function deleteResume(
  userId: string,
  resumeId: string
): Promise<void> {
  const supabase = await createClient();

  const resume = await getResumeById(userId, resumeId);
  if (!resume) throw new Error("Resume not found");

  const { error: storageError } = await supabase.storage
    .from("resumes")
    .remove([resume.file_path]);

  if (storageError) {
    console.error("Storage delete error:", storageError);
  }

  const { error } = await supabase
    .from("resumes")
    .delete()
    .eq("id", resumeId)
    .eq("user_id", userId);

  if (error) throw new Error("Failed to delete resume");
}

export async function getResumeCount(userId: string): Promise<number> {
  const supabase = await createClient();
  const { count, error } = await supabase
    .from("resumes")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId);

  if (error) return 0;
  return count ?? 0;
}
