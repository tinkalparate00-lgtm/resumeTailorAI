import type { Metadata } from "next";
import { getDashboardStatsAction, getRecentAnalysesAction } from "@/actions/analyses";
import { getResumesAction } from "@/actions/resumes";
import { getJobsAction } from "@/actions/jobs";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { RecentAnalyses } from "@/components/dashboard/recent-analyses";
import { AnalysisForm } from "@/components/dashboard/analysis-form";

export const metadata: Metadata = {
  title: "Dashboard — ResumeTailor AI",
  description: "Your resume analysis dashboard. View stats, run analyses, and manage your resumes.",
};

export default async function DashboardPage() {
  const [stats, recentAnalyses, resumes, jobs] = await Promise.all([
    getDashboardStatsAction(),
    getRecentAnalysesAction(),
    getResumesAction(),
    getJobsAction(),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-500">Welcome back! Here&apos;s your overview.</p>
      </div>

      <StatsCards stats={stats} />

      <div className="grid gap-8 lg:grid-cols-2">
        <AnalysisForm resumes={resumes} jobs={jobs} />
        <RecentAnalyses analyses={recentAnalyses} />
      </div>
    </div>
  );
}
