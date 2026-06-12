"use client";

import { useRouter } from "next/navigation";
import type { Resume } from "@/types";
import { ResumeUpload } from "@/components/dashboard/resume-upload";
import { ResumeList } from "@/components/dashboard/resume-list";

interface ResumesPageClientProps {
  initialResumes: Resume[];
}

export function ResumesPageClient({ initialResumes }: ResumesPageClientProps) {
  const router = useRouter();

  function handleRefresh() {
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Resumes</h1>
        <p className="text-gray-500">Upload and manage your resumes.</p>
      </div>

      <ResumeUpload onSuccess={handleRefresh} />
      <ResumeList resumes={initialResumes} onDelete={handleRefresh} />
    </div>
  );
}
