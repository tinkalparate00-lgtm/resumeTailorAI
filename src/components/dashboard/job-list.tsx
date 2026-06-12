"use client";

import { useState } from "react";
import { Briefcase, Trash2, Pencil } from "lucide-react";
import { toast } from "sonner";
import { deleteJobAction } from "@/actions/jobs";
import { formatDate } from "@/lib/utils";
import type { JobDescription } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface JobListProps {
  jobs: JobDescription[];
  onEdit?: (job: JobDescription) => void;
  onDelete?: () => void;
}

export function JobList({ jobs, onEdit, onDelete }: JobListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    setDeletingId(id);
    const result = await deleteJobAction(id);
    if (result.success) {
      toast.success("Job deleted");
      onDelete?.();
    } else {
      toast.error(result.error ?? "Delete failed");
    }
    setDeletingId(null);
  }

  if (jobs.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Briefcase className="h-12 w-12 text-gray-300" />
          <p className="mt-4 text-gray-500">No job descriptions saved yet</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {jobs.map((job) => (
        <Card key={job.id}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div className="flex items-center gap-3">
              <Briefcase className="h-5 w-5 text-blue-600" />
              <div>
                <CardTitle className="text-base">{job.job_title}</CardTitle>
                <p className="text-sm text-gray-500">{job.company}</p>
                <p className="text-xs text-gray-400">
                  Added {formatDate(job.created_at)}
                </p>
              </div>
            </div>
            <div className="flex gap-1">
              {onEdit && (
                <Button variant="ghost" size="icon" onClick={() => onEdit(job)}>
                  <Pencil className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                disabled={deletingId === job.id}
                onClick={() => handleDelete(job.id)}
              >
                <Trash2 className="h-4 w-4 text-red-500" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <p className="line-clamp-3 text-sm text-gray-600 dark:text-gray-400">
              {job.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
