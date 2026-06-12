import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAnalysisByIdAction } from "@/actions/analyses";
import { AnalysisResults } from "@/components/dashboard/analysis-results";
import { Button } from "@/components/ui/button";

interface AnalysisDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function AnalysisDetailPage({ params }: AnalysisDetailPageProps) {
  const { id } = await params;
  const analysis = await getAnalysisByIdAction(id);

  if (!analysis) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard/analyses">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Analysis Results</h1>
          <p className="text-gray-500">
            {analysis.resume?.filename} vs {analysis.job_description?.job_title}
          </p>
        </div>
      </div>

      <AnalysisResults analysis={analysis} />
    </div>
  );
}
