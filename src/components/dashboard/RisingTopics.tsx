import { TrendingUp } from "lucide-react";
import { topicTrends, formatNum } from "@/lib/analytics";

const rising = topicTrends
  .filter((t) => t.status === "rising" || t.status === "peaking")
  .sort((a, b) => b.total_reactions - a.total_reactions)
  .slice(0, 6);

const STATUS_COLOR: Record<string, string> = {
  rising:   "text-status-rising",
  peaking:  "text-chart-accent",
  declining:"text-status-declining",
  stable:   "text-muted-foreground",
};

export function RisingTopics() {
  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-5 border-b border-border">
        <h3 className="section-header mb-1">Rising Topics</h3>
        <p className="text-sm text-muted-foreground">
          Trending hashtags by engagement momentum
        </p>
      </div>
      <div className="divide-y divide-border">
        {rising.length === 0 ? (
          <div className="p-4 text-center text-sm text-muted-foreground">
            No data yet — run the notebook first.
          </div>
        ) : (
          rising.map((topic, index) => (
            <div
              key={topic.topic}
              className="p-4 flex items-center gap-4 hover:bg-secondary/30 transition-colors animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="w-8 text-sm font-medium text-muted-foreground">#{index + 1}</div>
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-4 h-4 text-accent" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-foreground text-sm">#{topic.topic}</h4>
                <p className={`text-xs capitalize ${STATUS_COLOR[topic.status]}`}>{topic.status}</p>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-foreground">{formatNum(topic.total_reactions)}</div>
                <div className="text-xs text-muted-foreground">reactions</div>
              </div>
            </div>
          ))
        )}
      </div>
      {rising.length > 0 && (
        <div className="p-3 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            {topicTrends.length} topics tracked total
          </p>
        </div>
      )}
    </div>
  );
}
