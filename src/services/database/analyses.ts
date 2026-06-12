import { createClient } from "@/lib/supabase/server";
import type { Analysis, AnalysisResult, AnalysisWithRelations } from "@/types";

export async function getAnalyses(userId: string): Promise<AnalysisWithRelations[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("analyses")
    .select(
      `
      *,
      resume:resumes(*),
      job_description:job_descriptions(*)
    `
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw new Error("Failed to fetch analyses");
  return (data ?? []) as AnalysisWithRelations[];
}

export async function getAnalysisById(
  userId: string,
  analysisId: string
): Promise<AnalysisWithRelations | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("analyses")
    .select(
      `
      *,
      resume:resumes(*),
      job_description:job_descriptions(*)
    `
    )
    .eq("id", analysisId)
    .eq("user_id", userId)
    .single();

  if (error) return null;
  return data as AnalysisWithRelations;
}

export async function createAnalysis(
  userId: string,
  resumeId: string,
  jobDescriptionId: string,
  result: AnalysisResult
): Promise<Analysis> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("analyses")
    .insert({
      user_id: userId,
      resume_id: resumeId,
      job_description_id: jobDescriptionId,
      match_score: result.score,
      missing_keywords: result.missingKeywords,
      matched_keywords: result.matchedKeywords,
      skill_gaps: result.skillGaps,
      suggestions: result.suggestions,
    })
    .select()
    .single();

  if (error) throw new Error("Failed to save analysis");
  return data;
}

export async function getRecentAnalyses(
  userId: string,
  limit = 5
): Promise<AnalysisWithRelations[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("analyses")
    .select(
      `
      *,
      resume:resumes(*),
      job_description:job_descriptions(*)
    `
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw new Error("Failed to fetch recent analyses");
  return (data ?? []) as AnalysisWithRelations[];
}

export async function getAnalysisStats(userId: string): Promise<{
  total: number;
  averageScore: number;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("analyses")
    .select("match_score")
    .eq("user_id", userId);

  if (error || !data?.length) return { total: 0, averageScore: 0 };

  const total = data.length;
  const averageScore =
    data.reduce((sum, a) => sum + Number(a.match_score), 0) / total;

  return { total, averageScore: Math.round(averageScore) };
}
