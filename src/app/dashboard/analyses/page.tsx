import type { Metadata } from "next";
import Link from "next/link";
import { getAnalysesAction } from "@/actions/analyses";
import { formatDate, formatScore } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Analysis History — ResumeTailor AI",
  description: "View all your past resume analyses, match scores, and AI suggestions.",
};

export default async function AnalysesPage() {
  const analyses = await getAnalysesAction();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Analysis History</h1>
        <p className="text-gray-500">View all your resume analyses.</p>
      </div>

      {analyses.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-gray-500">
            No analyses yet. Go to the dashboard to run your first analysis.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {analyses.map((analysis) => (
            <Link key={analysis.id} href={`/dashboard/analyses/${analysis.id}`}>
              <Card className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-900">
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                  <div>
                    <CardTitle className="text-base">
                      {analysis.resume?.filename ?? "Resume"} →{" "}
                      {analysis.job_description?.job_title ?? "Job"}
                    </CardTitle>
                    <p className="text-sm text-gray-500">
                      {analysis.job_description?.company} · {formatDate(analysis.created_at)}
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
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
