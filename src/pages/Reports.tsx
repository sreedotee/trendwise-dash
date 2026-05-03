import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { FileText, Download, Calendar, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface Report {
  id: string;
  title: string;
  description: string;
  type: "weekly" | "monthly" | "custom";
  generatedAt: string;
  pages: number;
}

const reportsData: Report[] = [
  {
    id: "1",
    title: "Weekly Trend Summary",
    description: "Overview of top trending topics, rising keywords, and creator activity for the past 7 days",
    type: "weekly",
    generatedAt: "Dec 18, 2024",
    pages: 12,
  },
  {
    id: "2",
    title: "Monthly Industry Analysis",
    description: "Deep dive into industry-specific trends, sentiment shifts, and competitive landscape",
    type: "monthly",
    generatedAt: "Dec 1, 2024",
    pages: 28,
  },
  {
    id: "3",
    title: "Q4 Executive Summary",
    description: "Quarterly report covering major trends, key insights, and strategic recommendations",
    type: "custom",
    generatedAt: "Nov 15, 2024",
    pages: 45,
  },
  {
    id: "4",
    title: "Creator Performance Report",
    description: "Analysis of top performing creators, content strategies, and engagement benchmarks",
    type: "weekly",
    generatedAt: "Dec 11, 2024",
    pages: 15,
  },
  {
    id: "5",
    title: "Sentiment Analysis Deep Dive",
    description: "Comprehensive sentiment analysis across industries with trend forecasting",
    type: "monthly",
    generatedAt: "Nov 30, 2024",
    pages: 22,
  },
];

const reportTypes = {
  weekly: { label: "Weekly", color: "bg-accent/10 text-accent" },
  monthly: { label: "Monthly", color: "bg-chart-secondary/10 text-chart-secondary" },
  custom: { label: "Custom", color: "bg-chart-accent/10 text-chart-accent" },
};

export default function Reports() {
  const { toast } = useToast();

  const handleGenerate = (type: string) => {
    toast({
      title: "Generating Report",
      description: `Your ${type} report is being generated. This may take a few moments.`,
    });
  };

  const handleDownload = (title: string) => {
    toast({
      title: "Download Started",
      description: `Downloading "${title}"...`,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Reports</h1>
            <p className="text-muted-foreground">
              Access generated reports and export analytics data
            </p>
          </div>
          <Button className="gap-2 bg-primary hover:bg-primary/90" onClick={() => handleGenerate("new")}>
            <FileText className="w-4 h-4" />
            Generate Report
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div 
            className="bg-card rounded-lg border border-border p-5 hover:shadow-md transition-shadow cursor-pointer animate-fade-in"
            onClick={() => handleGenerate("Weekly Summary")}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-accent/10">
                <Calendar className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-medium text-foreground">Weekly Summary</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Auto-generated every Monday with key insights from the past week
            </p>
            <div className="flex items-center text-sm text-accent font-medium">
              Generate now
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>
          <div 
            className="bg-card rounded-lg border border-border p-5 hover:shadow-md transition-shadow cursor-pointer animate-fade-in" 
            style={{ animationDelay: "50ms" }}
            onClick={() => handleGenerate("Monthly Analysis")}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-chart-secondary/10">
                <Clock className="w-5 h-5 text-chart-secondary" />
              </div>
              <h3 className="font-medium text-foreground">Monthly Analysis</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Comprehensive monthly report with trends and predictions
            </p>
            <div className="flex items-center text-sm text-chart-secondary font-medium">
              Generate now
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>
          <div 
            className="bg-card rounded-lg border border-border p-5 hover:shadow-md transition-shadow cursor-pointer animate-fade-in" 
            style={{ animationDelay: "100ms" }}
            onClick={() => handleGenerate("Custom")}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-chart-accent/10">
                <FileText className="w-5 h-5 text-chart-accent" />
              </div>
              <h3 className="font-medium text-foreground">Custom Report</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Build a custom report with selected metrics and date range
            </p>
            <div className="flex items-center text-sm text-chart-accent font-medium">
              Create custom
              <ArrowRight className="w-4 h-4 ml-1" />
            </div>
          </div>
        </div>

        {/* Reports List */}
        <div className="bg-card rounded-lg border border-border">
          <div className="p-5 border-b border-border">
            <h2 className="section-header mb-0">Recent Reports</h2>
          </div>
          <div className="divide-y divide-border">
            {reportsData.map((report, index) => (
              <div
                key={report.id}
                className="p-5 flex items-center justify-between hover:bg-secondary/30 transition-colors animate-fade-in"
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-secondary">
                    <FileText className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-foreground">{report.title}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${reportTypes[report.type].color}`}>
                        {reportTypes[report.type].label}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{report.description}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>Generated: {report.generatedAt}</span>
                      <span>{report.pages} pages</span>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-2" onClick={() => handleDownload(report.title)}>
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
