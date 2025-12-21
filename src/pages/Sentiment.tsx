import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ThumbsUp, ThumbsDown, Minus, TrendingUp, MessageSquare } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const sentimentData = [
  { name: "Positive", value: 58, color: "hsl(var(--status-rising))" },
  { name: "Neutral", value: 28, color: "hsl(var(--muted-foreground))" },
  { name: "Negative", value: 14, color: "hsl(var(--status-declining))" },
];

const topicSentiment = [
  { topic: "AI & Automation", positive: 72, neutral: 20, negative: 8 },
  { topic: "Remote Work", positive: 65, neutral: 25, negative: 10 },
  { topic: "Layoffs", positive: 12, neutral: 28, negative: 60 },
  { topic: "Career Growth", positive: 78, neutral: 18, negative: 4 },
  { topic: "Leadership", positive: 55, neutral: 35, negative: 10 },
  { topic: "Sustainability", positive: 68, neutral: 25, negative: 7 },
];

const sentimentTrend = [
  { date: "Week 1", positive: 55, neutral: 30, negative: 15 },
  { date: "Week 2", positive: 58, neutral: 28, negative: 14 },
  { date: "Week 3", positive: 54, neutral: 32, negative: 14 },
  { date: "Week 4", positive: 60, neutral: 27, negative: 13 },
  { date: "Week 5", positive: 62, neutral: 26, negative: 12 },
  { date: "Week 6", positive: 58, neutral: 28, negative: 14 },
];

export default function Sentiment() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Sentiment Analysis</h1>
          <p className="text-muted-foreground">
            Track sentiment trends across LinkedIn conversations
          </p>
        </div>

        {/* Sentiment Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="kpi-card animate-fade-in">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-status-rising/10">
                <ThumbsUp className="w-5 h-5 text-status-rising" />
              </div>
              <span className="text-sm text-muted-foreground">Positive</span>
            </div>
            <p className="text-3xl font-bold text-status-rising">58%</p>
            <p className="text-sm text-muted-foreground mt-1">+3% vs last period</p>
          </div>
          <div className="kpi-card animate-fade-in" style={{ animationDelay: "50ms" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-secondary">
                <Minus className="w-5 h-5 text-muted-foreground" />
              </div>
              <span className="text-sm text-muted-foreground">Neutral</span>
            </div>
            <p className="text-3xl font-bold text-foreground">28%</p>
            <p className="text-sm text-muted-foreground mt-1">-2% vs last period</p>
          </div>
          <div className="kpi-card animate-fade-in" style={{ animationDelay: "100ms" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-status-declining/10">
                <ThumbsDown className="w-5 h-5 text-status-declining" />
              </div>
              <span className="text-sm text-muted-foreground">Negative</span>
            </div>
            <p className="text-3xl font-bold text-status-declining">14%</p>
            <p className="text-sm text-muted-foreground mt-1">-1% vs last period</p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sentiment Distribution */}
          <div className="chart-container">
            <h3 className="section-header mb-4">Overall Sentiment Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {sentimentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-4">
              {sentimentData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-muted-foreground">
                    {item.name} ({item.value}%)
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Sentiment by Topic */}
          <div className="chart-container">
            <h3 className="section-header mb-4">Sentiment by Topic</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topicSentiment} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                  <XAxis
                    type="number"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="topic"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    width={120}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="positive" stackId="a" fill="hsl(var(--status-rising))" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="neutral" stackId="a" fill="hsl(var(--chart-tertiary))" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="negative" stackId="a" fill="hsl(var(--status-declining))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
