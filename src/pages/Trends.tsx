import { useState, useMemo } from "react";
import { Search, X, TrendingUp, TrendingDown, Minus, Activity } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { topicTrends, formatNum } from "@/lib/analytics";
import type { TopicTrend } from "@/data/types";

const STATUS_META = {
  rising:   { label: "Rising",   color: "hsl(var(--status-rising))",   icon: TrendingUp },
  peaking:  { label: "Peaking",  color: "hsl(var(--chart-accent))",    icon: Activity },
  declining:{ label: "Declining",color: "hsl(var(--status-declining))",icon: TrendingDown },
  stable:   { label: "Stable",   color: "hsl(var(--muted-foreground))",icon: Minus },
};

export default function Trends() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<TopicTrend | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return topicTrends.filter((t) => {
      const matchSearch = t.topic.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || t.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [search, statusFilter]);

  const counts = useMemo(() => ({
    rising:    topicTrends.filter(t => t.status === "rising").length,
    peaking:   topicTrends.filter(t => t.status === "peaking").length,
    declining: topicTrends.filter(t => t.status === "declining").length,
    stable:    topicTrends.filter(t => t.status === "stable").length,
  }), []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Topic Trends</h1>
          <p className="text-muted-foreground">
            {topicTrends.length} topics tracked — trend trajectory classified by post volume over time
          </p>
        </div>

        {/* Status filter pills */}
        <div className="flex flex-wrap gap-2">
          {[
            { key: "all", label: `All (${topicTrends.length})`, color: "hsl(var(--foreground))" },
            { key: "rising",    label: `Rising (${counts.rising})`,       color: STATUS_META.rising.color },
            { key: "peaking",   label: `Peaking (${counts.peaking})`,     color: STATUS_META.peaking.color },
            { key: "declining", label: `Declining (${counts.declining})`, color: STATUS_META.declining.color },
            { key: "stable",    label: `Stable (${counts.stable})`,       color: STATUS_META.stable.color },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setStatusFilter(f.key)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                statusFilter === f.key
                  ? "bg-accent text-accent-foreground border-accent"
                  : "bg-card text-muted-foreground border-border hover:border-accent/50"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card"
          />
        </div>

        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <table className="data-table">
            <thead>
              <tr>
                <th>Topic</th>
                <th>Status</th>
                <th>Total Posts</th>
                <th>Total Reactions</th>
                <th>Avg Reactions</th>
                <th>Trend</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t, i) => {
                const meta = STATUS_META[t.status];
                const Icon = meta.icon;
                const avgReactions = t.total_posts > 0 ? Math.round(t.total_reactions / t.total_posts) : 0;
                const sparkCounts = t.months.map(m => m.count);
                const maxCount = Math.max(...sparkCounts, 1);

                return (
                  <tr
                    key={t.topic}
                    className="cursor-pointer animate-fade-in"
                    style={{ animationDelay: `${(i % 20) * 30}ms` }}
                    onClick={() => setSelected(t)}
                  >
                    <td className="font-medium text-foreground">#{t.topic}</td>
                    <td>
                      <span className="flex items-center gap-1.5 text-xs font-medium" style={{ color: meta.color }}>
                        <Icon className="w-3.5 h-3.5" />
                        {meta.label}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${Math.round((t.total_posts / (filtered[0]?.total_posts || 1)) * 100)}%`,
                              backgroundColor: meta.color,
                            }}
                          />
                        </div>
                        <span className="text-sm font-medium text-foreground">{t.total_posts}</span>
                      </div>
                    </td>
                    <td className="text-muted-foreground">{formatNum(t.total_reactions)}</td>
                    <td className="text-muted-foreground">{formatNum(avgReactions)}</td>
                    <td>
                      <svg width="60" height="20" viewBox={`0 0 60 20`}>
                        <polyline
                          points={sparkCounts.map((v, idx) =>
                            `${(idx / Math.max(sparkCounts.length - 1, 1)) * 60},${20 - (v / maxCount) * 18}`
                          ).join(" ")}
                          fill="none"
                          stroke={meta.color}
                          strokeWidth="1.5"
                        />
                      </svg>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-muted-foreground">
                    No topics match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail panel */}
      {selected && (
        <>
          <div className="fixed inset-0 bg-foreground/20 z-40" onClick={() => setSelected(null)} />
          <div className="fixed inset-y-0 right-0 w-[440px] max-w-full bg-card border-l border-border shadow-xl z-50 overflow-y-auto animate-slide-in-right">
            <div className="sticky top-0 bg-card border-b border-border p-5 flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold text-foreground">#{selected.topic}</h2>
                <span
                  className="text-xs font-medium"
                  style={{ color: STATUS_META[selected.status].color }}
                >
                  {STATUS_META[selected.status].label}
                </span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSelected(null)}>
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="p-5 space-y-5">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Total Posts", value: selected.total_posts },
                  { label: "Total Reactions", value: formatNum(selected.total_reactions) },
                  { label: "Avg Reactions", value: formatNum(Math.round(selected.total_reactions / (selected.total_posts || 1))) },
                  { label: "Status", value: STATUS_META[selected.status].label },
                ].map((s) => (
                  <div key={s.label} className="bg-secondary rounded-lg p-3">
                    <p className="text-xs text-muted-foreground mb-1">{s.label}</p>
                    <p className="text-lg font-semibold text-foreground">{s.value}</p>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-sm font-medium text-foreground mb-3">Post Volume Over Time</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={selected.months}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} angle={-30} textAnchor="end" height={40} />
                      <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                      <Tooltip
                        contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                      />
                      <Line
                        type="monotone"
                        dataKey="count"
                        stroke={STATUS_META[selected.status].color}
                        strokeWidth={2}
                        dot={{ r: 3 }}
                        name="Posts"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-foreground mb-3">Avg Reactions Over Time</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={selected.months}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} angle={-30} textAnchor="end" height={40} />
                      <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                      <Tooltip
                        contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                      />
                      <Line
                        type="monotone"
                        dataKey="avg_reactions"
                        stroke="hsl(var(--chart-accent))"
                        strokeWidth={2}
                        dot={{ r: 3 }}
                        name="Avg Reactions"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
