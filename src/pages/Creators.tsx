import { useState, useMemo } from "react";
import { Search, User } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Sparkline } from "@/components/dashboard/Sparkline";
import { creatorStats, formatNum } from "@/lib/analytics";

export default function Creators() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () =>
      creatorStats.filter(
        (c) =>
          c.author.toLowerCase().includes(search.toLowerCase()) ||
          (c.headline || "").toLowerCase().includes(search.toLowerCase()) ||
          (c.location || "").toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Top Creators</h1>
          <p className="text-muted-foreground">
            {creatorStats.length} authors ranked by total reactions — engagement leaders in the dataset
          </p>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, title, or location..."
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
                <th>Creator</th>
                <th>Followers</th>
                <th>Posts</th>
                <th>Total Reactions</th>
                <th>Total Comments</th>
                <th>Avg Engagement</th>
                <th>Top Topics</th>
                <th>Trend</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => {
                const sparkData = Array.from({ length: 7 }, (_, j) =>
                  Math.round((c.avg_engagement / 10) * (0.5 + j * 0.1 + Math.random() * 0.3))
                );
                const rank = creatorStats.indexOf(c) + 1;

                return (
                  <tr key={c.author} className="animate-fade-in" style={{ animationDelay: `${(i % 20) * 30}ms` }}>
                    <td className="text-muted-foreground text-sm font-medium">{rank}</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-accent" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{c.author}</p>
                          <p className="text-xs text-muted-foreground truncate max-w-[160px]">
                            {c.headline || c.location || "—"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="text-muted-foreground">{formatNum(c.followers)}</td>
                    <td className="text-foreground font-medium">{c.post_count}</td>
                    <td className="font-semibold text-foreground">{formatNum(c.total_reactions)}</td>
                    <td className="text-muted-foreground">{formatNum(c.total_comments)}</td>
                    <td className="text-muted-foreground">{formatNum(c.avg_engagement)}</td>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        {(c.top_topics || []).slice(0, 2).map((t) => (
                          <span key={t} className="px-1.5 py-0.5 rounded bg-secondary text-xs text-muted-foreground">
                            #{t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <Sparkline data={sparkData} trend="up" width={60} height={20} />
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="text-center py-8 text-muted-foreground">No creators match.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
