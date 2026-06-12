"use server";

import { getCurrentUser } from "@/actions/auth";
import { createAnalysisSchema } from "@/validators/analysis";
import * as analysisService from "@/services/database/analyses";
import * as resumeService from "@/services/database/resumes";
import * as jobService from "@/services/database/jobs";
import { analyzeResume } from "@/services/ai/analyzeResume";
import { generateCoverLetter } from "@/services/ai/generateCoverLetter";
import { improveResumeBullets } from "@/services/ai/improveResumeBullets";
import type { ActionResult, Analysis, AnalysisWithRelations, DashboardStats } from "@/types";
import * as resumeDb from "@/services/database/resumes";
import * as jobDb from "@/services/database/jobs";

export async function createAnalysisAction(
  formData: FormData
): Promise<ActionResult<Analysis>> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, error: "You must be logged in" };
  }

  const parsed = createAnalysisSchema.safeParse({
    resumeId: formData.get("resumeId"),
    jobDescriptionId: formData.get("jobDescriptionId"),
  });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const resume = await resumeService.getResumeById(user.id, parsed.data.resumeId);
  const job = await jobService.getJobDescriptionById(
    user.id,
    parsed.data.jobDescriptionId
  );

  if (!resume || !job) {
    return { success: false, error: "Resume or job description not found" };
  }

  try {
    const result = await analyzeResume(resume.extracted_text, job.description);
    const analysis = await analysisService.createAnalysis(
      user.id,
      parsed.data.resumeId,
      parsed.data.jobDescriptionId,
      result
    );
    return { success: true, data: analysis };
  } catch {
    return { success: false, error: "Analysis failed. Please try again later." };
  }
}

export async function generateCoverLetterAction(
  formData: FormData
): Promise<ActionResult<string>> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, error: "You must be logged in" };
  }

  const resumeId = formData.get("resumeId") as string;
  const jobDescriptionId = formData.get("jobDescriptionId") as string;

  const resume = await resumeService.getResumeById(user.id, resumeId);
  const job = await jobService.getJobDescriptionById(user.id, jobDescriptionId);

  if (!resume || !job) {
    return { success: false, error: "Resume or job description not found" };
  }

  try {
    const coverLetter = await generateCoverLetter(
      resume.extracted_text,
      job.description
    );
    return { success: true, data: coverLetter };
  } catch {
    return { success: false, error: "Cover letter generation failed. Please try again." };
  }
}

export async function improveBulletsAction(
  formData: FormData
): Promise<ActionResult<string>> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, error: "You must be logged in" };
  }

  const resumeId = formData.get("resumeId") as string;
  const jobDescriptionId = formData.get("jobDescriptionId") as string;

  const resume = await resumeService.getResumeById(user.id, resumeId);
  const job = await jobService.getJobDescriptionById(user.id, jobDescriptionId);

  if (!resume || !job) {
    return { success: false, error: "Resume or job description not found" };
  }

  try {
    const bullets = await improveResumeBullets(
      resume.extracted_text,
      job.description
    );
    return { success: true, data: bullets };
  } catch {
    return { success: false, error: "Bullet enhancement failed. Please try again." };
  }
}

export async function getAnalysesAction(): Promise<AnalysisWithRelations[]> {
  const user = await getCurrentUser();
  if (!user) return [];
  return analysisService.getAnalyses(user.id);
}

export async function getAnalysisByIdAction(
  analysisId: string
): Promise<AnalysisWithRelations | null> {
  const user = await getCurrentUser();
  if (!user) return null;
  return analysisService.getAnalysisById(user.id, analysisId);
}

export async function getDashboardStatsAction(): Promise<DashboardStats> {
  const user = await getCurrentUser();
  if (!user) {
    return { totalResumes: 0, totalJobs: 0, totalAnalyses: 0, averageScore: 0 };
  }

  const [resumeCount, jobCount, analysisStats] = await Promise.all([
    resumeDb.getResumeCount(user.id),
    jobDb.getJobCount(user.id),
    analysisService.getAnalysisStats(user.id),
  ]);

  return {
    totalResumes: resumeCount,
    totalJobs: jobCount,
    totalAnalyses: analysisStats.total,
    averageScore: analysisStats.averageScore,
  };
}

export async function getRecentAnalysesAction() {
  const user = await getCurrentUser();
  if (!user) return [];
  return analysisService.getRecentAnalyses(user.id);
}
