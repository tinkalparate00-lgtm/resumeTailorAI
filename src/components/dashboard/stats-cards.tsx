import { FileText, Briefcase, BarChart3, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DashboardStats } from "@/types";

interface StatsCardsProps {
  stats: DashboardStats;
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: "Resumes",
      value: stats.totalResumes,
      icon: FileText,
      description: "Uploaded resumes",
    },
    {
      title: "Job Descriptions",
      value: stats.totalJobs,
      icon: Briefcase,
      description: "Saved jobs",
    },
    {
      title: "Analyses",
      value: stats.totalAnalyses,
      icon: BarChart3,
      description: "Completed analyses",
    },
    {
      title: "Avg. Match Score",
      value: `${stats.averageScore}%`,
      icon: TrendingUp,
      description: "Across all analyses",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            <card.icon className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
            <p className="text-xs text-gray-500">{card.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
