import { useState, useMemo } from "react";
import { Search, MessageSquare, Heart, Eye } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Input } from "@/components/ui/input";
import { posts, formatNum } from "@/lib/analytics";

// "Companies" page repurposed as the full Post Explorer
export default function Companies() {
  const [search, setSearch] = useState("");
  const [sentimentFilter, setSentimentFilter] = useState("all");

  const filtered = useMemo(
    () =>
      posts
        .filter((p) => {
          const q = search.toLowerCase();
          const matchSearch =
            p.content.toLowerCase().includes(q) ||
            p.author.toLowerCase().includes(q) ||
            p.topics.some((t) => t.toLowerCase().includes(q));
          const matchSentiment = sentimentFilter === "all" || p.sentiment === sentimentFilter;
          return matchSearch && matchSentiment;
        })
        .slice(0, 60),
    [search, sentimentFilter]
  );

  const sentimentColor = {
    positive: "text-status-rising bg-status-rising/10",
    neutral: "text-muted-foreground bg-secondary",
    negative: "text-status-declining bg-status-declining/10",
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Post Explorer</h1>
          <p className="text-muted-foreground">
            Browse all {posts.length.toLocaleString()} posts — search by content, author, or topic
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search posts, authors, topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-card"
            />
          </div>
          {["all", "positive", "neutral", "negative"].map((s) => (
            <button
              key={s}
              onClick={() => setSentimentFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors capitalize ${
                sentimentFilter === s
                  ? "bg-accent text-accent-foreground border-accent"
                  : "bg-card text-muted-foreground border-border hover:border-accent/50"
              }`}
            >
              {s}
            </button>
          ))}
          <span className="text-sm text-muted-foreground ml-auto">
            {filtered.length} result{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((post, i) => (
            <div
              key={post.id}
              className="bg-card rounded-lg border border-border p-5 hover:shadow-md transition-shadow animate-fade-in flex flex-col gap-3"
              style={{ animationDelay: `${(i % 12) * 40}ms` }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-foreground text-sm leading-tight">{post.author}</p>
                  <p className="text-xs text-muted-foreground truncate">{post.headline || post.location || "—"}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0 capitalize ${sentimentColor[post.sentiment]}`}>
                  {post.sentiment}
                </span>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-4">{post.content}</p>

              {post.topics.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {post.topics.slice(0, 4).map((t) => (
                    <span key={t} className="px-1.5 py-0.5 rounded bg-secondary text-xs text-muted-foreground">
                      #{t}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-4 pt-1 border-t border-border text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{formatNum(post.reactions)}</span>
                <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" />{formatNum(post.comments)}</span>
                <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{formatNum(post.views)}</span>
                <span className="ml-auto">{post.month}</span>
              </div>
            </div>
          ))}
        </div>

        {posts.length > 60 && (
          <p className="text-center text-sm text-muted-foreground">
            Showing top 60 of {posts.length} posts. Use search to narrow down.
          </p>
        )}
      </div>
    </DashboardLayout>
  );
}
