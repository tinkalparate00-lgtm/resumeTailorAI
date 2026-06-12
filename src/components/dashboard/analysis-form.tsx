"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createAnalysisAction } from "@/actions/analyses";
import type { Resume, JobDescription } from "@/types";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AnalysisFormProps {
  resumes: Resume[];
  jobs: JobDescription[];
}

export function AnalysisForm({ resumes, jobs }: AnalysisFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [resumeId, setResumeId] = useState("");
  const [jobId, setJobId] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!resumeId || !jobId) {
      toast.error("Please select both a resume and job description");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("resumeId", resumeId);
    formData.append("jobDescriptionId", jobId);

    const result = await createAnalysisAction(formData);
    if (result.success && result.data) {
      toast.success("Analysis complete!");
      router.push(`/dashboard/analyses/${result.data.id}`);
    } else {
      toast.error(result.error ?? "Analysis failed");
    }
    setLoading(false);
  }

  if (resumes.length === 0 || jobs.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-gray-500">
          {resumes.length === 0 && jobs.length === 0
            ? "Upload a resume and add a job description to run an analysis."
            : resumes.length === 0
              ? "Upload a resume first."
              : "Add a job description first."}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Run New Analysis</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="resume">Select Resume</Label>
            <select
              id="resume"
              value={resumeId}
              onChange={(e) => setResumeId(e.target.value)}
              className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-950"
              required
            >
              <option value="">Choose a resume...</option>
              {resumes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.filename}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="job">Select Job Description</Label>
            <select
              id="job"
              value={jobId}
              onChange={(e) => setJobId(e.target.value)}
              className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-950"
              required
            >
              <option value="">Choose a job...</option>
              {jobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.job_title} at {j.company}
                </option>
              ))}
            </select>
          </div>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Analyzing..." : "Analyze Resume"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
