"use server";

import { getCurrentUser } from "@/actions/auth";
import { jobDescriptionSchema } from "@/validators/job";
import * as jobService from "@/services/database/jobs";
import type { ActionResult, JobDescription } from "@/types";

export async function createJobAction(
  formData: FormData
): Promise<ActionResult<JobDescription>> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, error: "You must be logged in" };
  }

  const parsed = jobDescriptionSchema.safeParse({
    jobTitle: formData.get("jobTitle"),
    company: formData.get("company"),
    description: formData.get("description"),
  });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  try {
    const job = await jobService.createJobDescription(user.id, {
      job_title: parsed.data.jobTitle,
      company: parsed.data.company,
      description: parsed.data.description,
    });
    return { success: true, data: job };
  } catch {
    return { success: false, error: "Failed to save job description" };
  }
}

export async function updateJobAction(
  jobId: string,
  formData: FormData
): Promise<ActionResult<JobDescription>> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, error: "You must be logged in" };
  }

  const parsed = jobDescriptionSchema.safeParse({
    jobTitle: formData.get("jobTitle"),
    company: formData.get("company"),
    description: formData.get("description"),
  });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  try {
    const job = await jobService.updateJobDescription(user.id, jobId, {
      job_title: parsed.data.jobTitle,
      company: parsed.data.company,
      description: parsed.data.description,
    });
    return { success: true, data: job };
  } catch {
    return { success: false, error: "Failed to update job description" };
  }
}

export async function deleteJobAction(jobId: string): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, error: "You must be logged in" };
  }

  try {
    await jobService.deleteJobDescription(user.id, jobId);
    return { success: true };
  } catch {
    return { success: false, error: "Failed to delete job description" };
  }
}

export async function getJobsAction(): Promise<JobDescription[]> {
  const user = await getCurrentUser();
  if (!user) return [];
  return jobService.getJobDescriptions(user.id);
}
