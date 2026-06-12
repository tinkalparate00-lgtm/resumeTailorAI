"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { JobDescription } from "@/types";
import { JobForm } from "@/components/dashboard/job-form";
import { JobList } from "@/components/dashboard/job-list";
import { Button } from "@/components/ui/button";

interface JobsPageClientProps {
  initialJobs: JobDescription[];
}

export function JobsPageClient({ initialJobs }: JobsPageClientProps) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState<JobDescription | undefined>();

  function handleRefresh() {
    setShowForm(false);
    setEditingJob(undefined);
    router.refresh();
  }

  function handleEdit(job: JobDescription) {
    setEditingJob(job);
    setShowForm(true);
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Job Descriptions</h1>
          <p className="text-gray-500">Save job descriptions for analysis.</p>
        </div>
        {!showForm && (
          <Button onClick={() => setShowForm(true)}>Add Job</Button>
        )}
      </div>

      {showForm && (
        <JobForm
          job={editingJob}
          onSuccess={handleRefresh}
          onCancel={() => {
            setShowForm(false);
            setEditingJob(undefined);
          }}
        />
      )}

      <JobList
        jobs={initialJobs}
        onEdit={handleEdit}
        onDelete={handleRefresh}
      />
    </div>
  );
}
