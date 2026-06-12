"use client";

import { useState } from "react";
import { FileText, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteResumeAction } from "@/actions/resumes";
import { formatDate } from "@/lib/utils";
import type { Resume } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface ResumeListProps {
  resumes: Resume[];
  onDelete?: () => void;
}

export function ResumeList({ resumes, onDelete }: ResumeListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    setDeletingId(id);
    const result = await deleteResumeAction(id);
    if (result.success) {
      toast.success("Resume deleted");
      onDelete?.();
    } else {
      toast.error(result.error ?? "Delete failed");
    }
    setDeletingId(null);
  }

  if (resumes.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <FileText className="h-12 w-12 text-gray-300" />
          <p className="mt-4 text-gray-500">No resumes uploaded yet</p>
          <p className="text-sm text-gray-400">Upload a PDF or DOCX to get started</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Your Resumes</h2>
      {resumes.map((resume) => (
        <Card key={resume.id}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950">
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-base">{resume.filename}</CardTitle>
                <p className="text-xs text-gray-500">
                  Uploaded {formatDate(resume.created_at)}
                </p>
              </div>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  disabled={deletingId === resume.id}
                  aria-label={`Delete ${resume.filename}`}
                >
                  <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Resume</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete &quot;{resume.filename}&quot;? This
                    action cannot be undone and will also remove any analyses
                    linked to this resume.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    className="bg-red-600 hover:bg-red-700"
                    onClick={() => handleDelete(resume.id)}
                  >
                    {deletingId === resume.id ? "Deleting..." : "Delete"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
