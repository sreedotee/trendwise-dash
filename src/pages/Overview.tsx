import { useState } from "react";
import { FileText, Users, TrendingUp, Activity } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { KPICard } from "@/components/dashboard/KPICard";
import { TrendActivityChart } from "@/components/dashboard/TrendActivityChart";
import { RisingTopics } from "@/components/dashboard/RisingTopics";
import { TrendDetailPanel } from "@/components/trends/TrendDetailPanel";

const kpis = [
  {
    title: "Total Posts Analyzed",
    value: "1.2M",
    change: 12,
    changeLabel: "vs last period",
    icon: <FileText className="w-5 h-5 text-accent" />,
  },
  {
    title: "Active Creators",
    value: "48.3K",
    change: 8,
    changeLabel: "vs last period",
    icon: <Users className="w-5 h-5 text-accent" />,
  },
  {
    title: "Avg Engagement",
    value: "3.4%",
    change: -2,
    changeLabel: "vs last period",
    icon: <TrendingUp className="w-5 h-5 text-accent" />,
  },
  {
    title: "Trend Velocity",
    value: "78",
    change: 24,
    changeLabel: "momentum score",
    icon: <Activity className="w-5 h-5 text-accent" />,
  },
];

export default function Overview() {
  const [selectedTrend, setSelectedTrend] = useState<any>(null);

  const handleSelectTopic = (topic: any) => {
    setSelectedTrend({
      id: topic.id,
      name: topic.name,
      category: topic.category,
      momentum: Math.abs(topic.growth),
      engagement: parseInt(topic.mentions),
      status: topic.growth > 0 ? "rising" : topic.growth < 0 ? "declining" : "peaking",
      description: `Trending heavily with ${topic.mentions} mentions and a ${topic.growth}% growth.`
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Overview</h1>
          <p className="text-muted-foreground">
            Monitor LinkedIn trend activity and key performance indicators
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi, index) => (
            <KPICard key={index} {...kpi} />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart - Takes 2 columns */}
          <div className="lg:col-span-2">
            <TrendActivityChart />
          </div>

          {/* Rising Topics - Takes 1 column */}
          <div className="lg:col-span-1">
            <RisingTopics onSelectTopic={handleSelectTopic} />
          </div>
        </div>
      </div>

      {/* Detail Panel */}
      {selectedTrend && (
        <>
          <div
            className="fixed inset-0 bg-foreground/20 z-40"
            onClick={() => setSelectedTrend(null)}
          />
          <TrendDetailPanel
            trend={selectedTrend}
            onClose={() => setSelectedTrend(null)}
          />
        </>
      )}
    </DashboardLayout>
  );
}
