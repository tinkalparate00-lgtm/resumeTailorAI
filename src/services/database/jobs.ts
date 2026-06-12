import { createClient } from "@/lib/supabase/server";
import type { JobDescription } from "@/types";

export async function getJobDescriptions(
  userId: string
): Promise<JobDescription[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("job_descriptions")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw new Error("Failed to fetch job descriptions");
  return data ?? [];
}

export async function getJobDescriptionById(
  userId: string,
  jobId: string
): Promise<JobDescription | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("job_descriptions")
    .select("*")
    .eq("id", jobId)
    .eq("user_id", userId)
    .single();

  if (error) return null;
  return data;
}

export async function createJobDescription(
  userId: string,
  job: { job_title: string; company: string; description: string }
): Promise<JobDescription> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("job_descriptions")
    .insert({ user_id: userId, ...job })
    .select()
    .single();

  if (error) throw new Error("Failed to save job description");
  return data;
}

export async function updateJobDescription(
  userId: string,
  jobId: string,
  updates: { job_title?: string; company?: string; description?: string }
): Promise<JobDescription> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("job_descriptions")
    .update(updates)
    .eq("id", jobId)
    .eq("user_id", userId)
    .select()
    .single();

  if (error) throw new Error("Failed to update job description");
  return data;
}

export async function deleteJobDescription(
  userId: string,
  jobId: string
): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("job_descriptions")
    .delete()
    .eq("id", jobId)
    .eq("user_id", userId);

  if (error) throw new Error("Failed to delete job description");
}

export async function getJobCount(userId: string): Promise<number> {
  const supabase = await createClient();
  const { count, error } = await supabase
    .from("job_descriptions")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId);

  if (error) return 0;
  return count ?? 0;
}
