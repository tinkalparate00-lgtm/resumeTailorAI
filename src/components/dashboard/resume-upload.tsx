"use client";

import { useRef, useState } from "react";
import { Upload, FileText, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { uploadResumeAction } from "@/actions/resumes";
import { validateFile, extractTextFromFile } from "@/utils/file-parser";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function ResumeUpload({ onSuccess }: { onSuccess?: () => void }) {
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function processFile(file: File) {
    const validation = validateFile(file);
    if (!validation.valid) {
      toast.error(validation.error);
      return;
    }

    setLoading(true);
    try {
      const extractedText = await extractTextFromFile(file);
      const formData = new FormData();
      formData.append("file", file);
      formData.append("extractedText", extractedText);

      const result = await uploadResumeAction(formData);
      if (result.success) {
        toast.success("Resume uploaded successfully");
        onSuccess?.();
      } else {
        toast.error(result.error ?? "Upload failed");
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to process file"
      );
    } finally {
      setLoading(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Resume</CardTitle>
        <CardDescription>PDF or DOCX, max 10MB</CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className={`flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors ${
            dragActive
              ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
              : "border-gray-300 dark:border-gray-700"
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
        >
          {loading ? (
            <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
          ) : (
            <Upload className="h-10 w-10 text-gray-400" />
          )}
          <p className="mt-4 text-sm text-gray-500">
            Drag and drop your resume here, or
          </p>
          <Button
            variant="outline"
            className="mt-2"
            disabled={loading}
            onClick={() => inputRef.current?.click()}
          >
            <FileText className="mr-2 h-4 w-4" />
            Browse files
          </Button>
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="hidden"
            onChange={handleChange}
          />
        </div>
      </CardContent>
    </Card>
  );
}
