import { useMemo } from "react";
import { MessageSquare, Heart, Eye, Users, BarChart3 } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { KPICard } from "@/components/dashboard/KPICard";
import { TrendActivityChart } from "@/components/dashboard/TrendActivityChart";
import { RisingTopics } from "@/components/dashboard/RisingTopics";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from "recharts";
import { summary, getMediaTypeStats, formatNum } from "@/lib/analytics";

const SENTIMENT_COLORS = {
  positive: "hsl(var(--status-rising))",
  neutral: "hsl(var(--muted-foreground))",
  negative: "hsl(var(--status-declining))",
};

export default function Overview() {
  const mediaStats = useMemo(() => getMediaTypeStats(), []);

  const { positive, neutral, negative } = summary.sentiment_distribution;
  const total = positive + neutral + negative || 1;

  const sentimentPie = [
    { name: "Positive", value: positive, color: SENTIMENT_COLORS.positive },
    { name: "Neutral", value: neutral, color: SENTIMENT_COLORS.neutral },
    { name: "Negative", value: negative, color: SENTIMENT_COLORS.negative },
  ];

  const kpis = [
    {
      title: "Posts Analyzed",
      value: summary.total_posts.toLocaleString(),
      change: 0,
      changeLabel: "LinkedIn posts in dataset",
      icon: <MessageSquare className="w-5 h-5 text-accent" />,
    },
    {
      title: "Total Reactions",
      value: formatNum(summary.total_reactions),
      change: 0,
      changeLabel: "likes & reactions",
      icon: <Heart className="w-5 h-5 text-accent" />,
    },
    {
      title: "Total Views",
      value: formatNum(summary.total_views),
      change: 0,
      changeLabel: "combined post views",
      icon: <Eye className="w-5 h-5 text-accent" />,
    },
    {
      title: "Unique Creators",
      value: summary.unique_authors.toLocaleString(),
      change: 0,
      changeLabel: "distinct authors",
      icon: <Users className="w-5 h-5 text-accent" />,
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Overview</h1>
          <p className="text-muted-foreground">
            LinkedIn trend analysis — {summary.total_posts.toLocaleString()} posts analyzed
            {summary.date_range.start && ` · ${summary.date_range.start} to ${summary.date_range.end}`}
          </p>
        </div>

        {summary.total_posts === 0 && (
          <div className="bg-card border border-border rounded-lg p-6 text-center">
            <BarChart3 className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-1">No data loaded yet</h3>
            <p className="text-sm text-muted-foreground">
              Download the dataset from Kaggle, place it in <code className="text-accent">analysis_engine/linkedin_posts.csv</code>,
              run the Jupyter notebook, then copy <code className="text-accent">posts_processed.json</code> to <code className="text-accent">src/data/</code>.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi, i) => <KPICard key={i} {...kpi} />)}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TrendActivityChart />
          </div>
          <div className="lg:col-span-1">
            <RisingTopics />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sentiment distribution */}
          <div className="chart-container">
            <h3 className="section-header mb-1">Sentiment Distribution</h3>
            <p className="text-sm text-muted-foreground mb-4">
              VADER sentiment classification across all posts
            </p>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentPie}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={85}
                    paddingAngle={2}
                  >
                    {sentimentPie.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                    formatter={(v: number) => [`${v} posts (${Math.round((v / total) * 100)}%)`]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-2">
              {sentimentPie.map((s) => (
                <div key={s.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                  {s.name} ({Math.round((s.value / total) * 100)}%)
                </div>
              ))}
            </div>
          </div>

          {/* Media type distribution */}
          <div className="chart-container">
            <h3 className="section-header mb-1">Content Type Breakdown</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Posts by media type
            </p>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mediaStats.slice(0, 6)} margin={{ bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis
                    dataKey="type"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                    angle={-30}
                    textAnchor="end"
                    interval={0}
                  />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                    formatter={(v: number) => [v, "posts"]}
                  />
                  <Bar dataKey="count" fill="hsl(var(--chart-secondary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Avg reactions / post", value: summary.avg_reactions_per_post },
            { label: "Avg comments / post", value: summary.avg_comments_per_post },
            { label: "Trending topics", value: summary.unique_topics },
            { label: "Positive sentiment", value: `${Math.round((positive / total) * 100)}%` },
          ].map((s) => (
            <div key={s.label} className="bg-card rounded-lg border border-border p-4 text-center">
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
