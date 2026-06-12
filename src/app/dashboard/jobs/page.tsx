import type { Metadata } from "next";
import { getJobsAction } from "@/actions/jobs";
import { JobsPageClient } from "./jobs-client";

export const metadata: Metadata = {
  title: "Job Descriptions — ResumeTailor AI",
  description: "Save and manage job descriptions to run AI-powered resume analyses.",
};

export default async function JobsPage() {
  const jobs = await getJobsAction();
  return <JobsPageClient initialJobs={jobs} />;
}
