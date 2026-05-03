import { useMemo } from "react";
import { ThumbsUp, ThumbsDown, Minus } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line, Legend,
} from "recharts";
import { summary, sentimentByTopic, getSentimentOverTime } from "@/lib/analytics";

const COLORS = {
  positive: "hsl(var(--status-rising))",
  neutral:  "hsl(var(--muted-foreground))",
  negative: "hsl(var(--status-declining))",
};

export default function Sentiment() {
  const sentimentOverTime = useMemo(() => getSentimentOverTime(), []);

  const { positive, neutral, negative } = summary.sentiment_distribution;
  const total = positive + neutral + negative || 1;

  const pieData = [
    { name: "Positive", value: positive, color: COLORS.positive },
    { name: "Neutral",  value: neutral,  color: COLORS.neutral },
    { name: "Negative", value: negative, color: COLORS.negative },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Sentiment Analysis</h1>
          <p className="text-muted-foreground">
            VADER sentiment classification applied to {total.toLocaleString()} LinkedIn posts
          </p>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Positive", value: positive, icon: <ThumbsUp className="w-5 h-5 text-status-rising" />, bg: "bg-status-rising/10", textColor: "text-status-rising" },
            { label: "Neutral",  value: neutral,  icon: <Minus className="w-5 h-5 text-muted-foreground" />, bg: "bg-secondary",          textColor: "text-foreground" },
            { label: "Negative", value: negative, icon: <ThumbsDown className="w-5 h-5 text-status-declining" />, bg: "bg-status-declining/10", textColor: "text-status-declining" },
          ].map((s) => (
            <div key={s.label} className="kpi-card">
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-2 rounded-lg ${s.bg}`}>{s.icon}</div>
                <span className="text-sm text-muted-foreground">{s.label}</span>
              </div>
              <p className={`text-3xl font-bold ${s.textColor}`}>
                {Math.round((s.value / total) * 100)}%
              </p>
              <p className="text-sm text-muted-foreground mt-1">{s.value.toLocaleString()} posts</p>
            </div>
          ))}
        </div>

        {/* Pie + sentiment over time */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="chart-container">
            <h3 className="section-header mb-4">Overall Distribution</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={95} paddingAngle={2} dataKey="value">
                    {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                    formatter={(v: number) => [`${v} posts (${Math.round((v / total) * 100)}%)`]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-2">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-muted-foreground">{item.name} ({Math.round((item.value / total) * 100)}%)</span>
                </div>
              ))}
            </div>
          </div>

          <div className="chart-container">
            <h3 className="section-header mb-4">Sentiment Over Time</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sentimentOverTime}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} angle={-30} textAnchor="end" height={40} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                  <Legend />
                  <Line type="monotone" dataKey="positive" stroke={COLORS.positive} strokeWidth={2} dot={false} name="Positive" />
                  <Line type="monotone" dataKey="neutral"  stroke={COLORS.neutral}  strokeWidth={2} dot={false} name="Neutral" />
                  <Line type="monotone" dataKey="negative" stroke={COLORS.negative} strokeWidth={2} dot={false} name="Negative" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Sentiment by topic */}
        <div className="chart-container">
          <h3 className="section-header mb-1">Sentiment by Topic</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Positive / neutral / negative breakdown for top hashtag topics
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sentimentByTopic.slice(0, 12)} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis
                  type="category"
                  dataKey="topic"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                  width={110}
                  tickFormatter={(v) => `#${v}`}
                />
                <Tooltip
                  contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                  formatter={(v: number) => [`${v} posts`]}
                />
                <Bar dataKey="positive" stackId="a" fill={COLORS.positive} name="Positive" />
                <Bar dataKey="neutral"  stackId="a" fill={COLORS.neutral}  name="Neutral" />
                <Bar dataKey="negative" stackId="a" fill={COLORS.negative} name="Negative" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
