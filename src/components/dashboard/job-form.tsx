"use client";

import { useState } from "react";
import { toast } from "sonner";
import { createJobAction, updateJobAction } from "@/actions/jobs";
import type { JobDescription } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface JobFormProps {
  job?: JobDescription;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function JobForm({ job, onSuccess, onCancel }: JobFormProps) {
  const [loading, setLoading] = useState(false);
  const [jobTitle, setJobTitle] = useState(job?.job_title ?? "");
  const [company, setCompany] = useState(job?.company ?? "");
  const [description, setDescription] = useState(job?.description ?? "");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("jobTitle", jobTitle);
    formData.append("company", company);
    formData.append("description", description);

    const result = job
      ? await updateJobAction(job.id, formData)
      : await createJobAction(formData);

    if (result.success) {
      toast.success(job ? "Job updated" : "Job saved");
      onSuccess?.();
    } else {
      toast.error(result.error ?? "Failed to save job");
    }
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{job ? "Edit Job" : "Add Job Description"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="jobTitle">Job Title</Label>
            <Input
              id="jobTitle"
              name="jobTitle"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="Software Engineer"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company">Company</Label>
            <Input
              id="company"
              name="company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Acme Corp"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Job Description</Label>
            <Textarea
              id="description"
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Paste the full job description here..."
              rows={8}
              required
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : job ? "Update" : "Save"}
            </Button>
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
