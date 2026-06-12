"use client";

import { useState } from "react";
import { Copy, FileText, Sparkles } from "lucide-react";
import { toast } from "sonner";
import {
  generateCoverLetterAction,
  improveBulletsAction,
} from "@/actions/analyses";
import { formatScore } from "@/lib/utils";
import type { AnalysisWithRelations } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

interface AnalysisResultsProps {
  analysis: AnalysisWithRelations;
}

function getScoreVariant(score: number): "success" | "warning" | "destructive" {
  if (score >= 70) return "success";
  if (score >= 50) return "warning";
  return "destructive";
}

export function AnalysisResults({ analysis }: AnalysisResultsProps) {
  const [coverLetter, setCoverLetter] = useState<string | null>(null);
  const [bullets, setBullets] = useState<string | null>(null);
  const [loadingCover, setLoadingCover] = useState(false);
  const [loadingBullets, setLoadingBullets] = useState(false);

  const score = Number(analysis.match_score);

  async function handleCoverLetter() {
    setLoadingCover(true);
    const formData = new FormData();
    formData.append("resumeId", analysis.resume_id);
    formData.append("jobDescriptionId", analysis.job_description_id);
    const result = await generateCoverLetterAction(formData);
    if (result.success && result.data) {
      setCoverLetter(result.data);
      toast.success("Cover letter generated");
    } else {
      toast.error(result.error ?? "Generation failed");
    }
    setLoadingCover(false);
  }

  async function handleBullets() {
    setLoadingBullets(true);
    const formData = new FormData();
    formData.append("resumeId", analysis.resume_id);
    formData.append("jobDescriptionId", analysis.job_description_id);
    const result = await improveBulletsAction(formData);
    if (result.success && result.data) {
      setBullets(result.data);
      toast.success("Bullets enhanced");
    } else {
      toast.error(result.error ?? "Enhancement failed");
    }
    setLoadingBullets(false);
  }

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Match Score</CardTitle>
              <p className="text-sm text-gray-500">
                {analysis.resume?.filename} vs {analysis.job_description?.job_title}
              </p>
            </div>
            <Badge variant={getScoreVariant(score)} className="text-lg px-4 py-1">
              {formatScore(score)}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={score} className="h-3" />
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Matched Keywords</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {analysis.matched_keywords.map((kw) => (
              <Badge key={kw} variant="success">
                {kw}
              </Badge>
            ))}
            {analysis.matched_keywords.length === 0 && (
              <p className="text-sm text-gray-500">No matched keywords found</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Missing Keywords</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {analysis.missing_keywords.map((kw) => (
              <Badge key={kw} variant="warning">
                {kw}
              </Badge>
            ))}
            {analysis.missing_keywords.length === 0 && (
              <p className="text-sm text-gray-500">No missing keywords</p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Skill Gaps</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-inside list-disc space-y-1 text-sm">
            {analysis.skill_gaps.map((gap) => (
              <li key={gap}>{gap}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Suggestions</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-inside list-disc space-y-1 text-sm">
            {analysis.suggestions.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Separator />

      <div className="flex flex-wrap gap-3">
        <Button onClick={handleCoverLetter} disabled={loadingCover}>
          <FileText className="mr-2 h-4 w-4" />
          {loadingCover ? "Generating..." : "Generate Cover Letter"}
        </Button>
        <Button onClick={handleBullets} disabled={loadingBullets} variant="outline">
          <Sparkles className="mr-2 h-4 w-4" />
          {loadingBullets ? "Enhancing..." : "Improve Bullets"}
        </Button>
      </div>

      {coverLetter && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Cover Letter</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => copyToClipboard(coverLetter)}>
              <Copy className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="whitespace-pre-wrap text-sm">{coverLetter}</div>
          </CardContent>
        </Card>
      )}

      {bullets && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Enhanced Bullet Points</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => copyToClipboard(bullets)}>
              <Copy className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="whitespace-pre-wrap text-sm">{bullets}</div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
