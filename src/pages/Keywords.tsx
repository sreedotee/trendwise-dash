import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Input } from "@/components/ui/input";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { topKeywords, formatNum } from "@/lib/analytics";

export default function Keywords() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () => topKeywords.filter((k) => k.word.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  const chartData = topKeywords.slice(0, 20).map((k) => ({
    word: k.word.length > 12 ? k.word.slice(0, 12) + "…" : k.word,
    count: k.count,
    avg_reactions: k.avg_reactions,
  }));

  const maxCount = topKeywords[0]?.count || 1;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Keywords</h1>
          <p className="text-muted-foreground">
            Top {topKeywords.length} keywords extracted from post content via NLP
          </p>
        </div>

        {/* Top 20 chart */}
        <div className="chart-container">
          <h3 className="section-header mb-1">Top 20 Keywords by Post Frequency</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Most common meaningful terms across all LinkedIn posts
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ bottom: 30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis
                  dataKey="word"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                  angle={-40}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                  formatter={(v: number, name: string) => [v, name === "count" ? "Posts" : "Avg Reactions"]}
                />
                <Bar dataKey="count" fill="hsl(var(--chart-primary))" radius={[4, 4, 0, 0]} name="count" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Avg reactions chart */}
        <div className="chart-container">
          <h3 className="section-header mb-1">Top 20 Keywords by Avg Reactions</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Which keywords drive the most engagement
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={[...topKeywords].sort((a, b) => b.avg_reactions - a.avg_reactions).slice(0, 20).map(k => ({
                  word: k.word.length > 12 ? k.word.slice(0, 12) + "…" : k.word,
                  avg_reactions: k.avg_reactions,
                }))}
                margin={{ bottom: 30 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis
                  dataKey="word"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                  angle={-40}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                  formatter={(v: number) => [v, "Avg Reactions"]}
                />
                <Bar dataKey="avg_reactions" fill="hsl(var(--chart-accent))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Keyword cloud */}
        <div className="bg-card rounded-lg border border-border p-5">
          <h3 className="font-medium text-foreground mb-1">Keyword Cloud</h3>
          <p className="text-xs text-muted-foreground mb-4">
            Font size proportional to frequency — color indicates avg engagement
          </p>
          <div className="flex flex-wrap gap-2">
            {topKeywords.slice(0, 60).map((k) => {
              const size = Math.max(10, Math.min(20, 10 + Math.round((k.count / maxCount) * 10)));
              const hue = Math.min(260, Math.round((k.avg_reactions / (topKeywords[0]?.avg_reactions || 1)) * 260));
              return (
                <span
                  key={k.word}
                  className="px-2 py-0.5 rounded-md bg-secondary text-foreground font-medium cursor-default"
                  style={{ fontSize: `${size}px`, opacity: 0.6 + (k.count / maxCount) * 0.4, color: `hsl(${hue}, 70%, 60%)` }}
                  title={`${k.count} posts · ${k.avg_reactions} avg reactions`}
                >
                  {k.word}
                </span>
              );
            })}
          </div>
        </div>

        {/* Table */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search keywords..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-card"
          />
        </div>

        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Keyword</th>
                <th>Post Count</th>
                <th>Avg Reactions</th>
                <th>Frequency</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((k, i) => (
                <tr key={k.word} className="animate-fade-in" style={{ animationDelay: `${(i % 20) * 25}ms` }}>
                  <td className="text-muted-foreground text-sm">{i + 1}</td>
                  <td className="font-medium text-foreground">{k.word}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-accent rounded-full" style={{ width: `${Math.round((k.count / maxCount) * 100)}%` }} />
                      </div>
                      <span className="text-sm font-medium text-foreground">{k.count}</span>
                    </div>
                  </td>
                  <td className="text-muted-foreground">{formatNum(k.avg_reactions)}</td>
                  <td>
                    <span className="px-2 py-0.5 rounded-full bg-secondary text-xs text-muted-foreground">
                      {((k.count / maxCount) * 100).toFixed(1)}%
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={5} className="text-center py-8 text-muted-foreground">No keywords match.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
