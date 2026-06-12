import type { Metadata } from "next";
import { getResumesAction } from "@/actions/resumes";
import { ResumesPageClient } from "./resumes-client";

export const metadata: Metadata = {
  title: "My Resumes — ResumeTailor AI",
  description: "Upload and manage your resumes for AI-powered analysis.",
};

export default async function ResumesPage() {
  const resumes = await getResumesAction();
  return <ResumesPageClient initialResumes={resumes} />;
}
