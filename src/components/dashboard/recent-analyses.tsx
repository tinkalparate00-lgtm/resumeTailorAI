import Link from "next/link";
import { formatDate, formatScore } from "@/lib/utils";
import type { AnalysisWithRelations } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface RecentAnalysesProps {
  analyses: AnalysisWithRelations[];
}

export function RecentAnalyses({ analyses }: RecentAnalysesProps) {
  if (analyses.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-gray-500">
          No analyses yet. Run your first analysis to see results here.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Analyses</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {analyses.map((analysis) => (
          <Link
            key={analysis.id}
            href={`/dashboard/analyses/${analysis.id}`}
            className="flex items-center justify-between rounded-md border border-gray-200 p-3 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900"
          >
            <div>
              <p className="text-sm font-medium">
                {analysis.resume?.filename ?? "Resume"} →{" "}
                {analysis.job_description?.job_title ?? "Job"}
              </p>
              <p className="text-xs text-gray-500">
                {formatDate(analysis.created_at)}
              </p>
            </div>
            <Badge
              variant={
                Number(analysis.match_score) >= 70
                  ? "success"
                  : Number(analysis.match_score) >= 50
                    ? "warning"
                    : "destructive"
              }
            >
              {formatScore(Number(analysis.match_score))}
            </Badge>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
