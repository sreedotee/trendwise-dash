import { X, ExternalLink, TrendingUp, Users, MessageSquare, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { useToast } from "@/hooks/use-toast";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface TrendDetailPanelProps {
  trend: {
    id: string;
    name: string;
    category: string;
    momentum: number;
    engagement: number;
    status: "rising" | "peaking" | "declining";
    description?: string;
  };
  onClose: () => void;
}

const timelineData = [
  { date: "Week 1", value: 120 },
  { date: "Week 2", value: 180 },
  { date: "Week 3", value: 290 },
  { date: "Week 4", value: 420 },
  { date: "Week 5", value: 380 },
  { date: "Week 6", value: 520 },
];

const samplePosts = [
  {
    id: "1",
    author: "Sarah Chen",
    role: "VP of Engineering",
    content:
      "The shift to AI agents is reshaping how we think about automation. Teams that embrace this early will have a significant competitive advantage.",
    likes: 1243,
    comments: 89,
  },
  {
    id: "2",
    author: "Marcus Johnson",
    role: "Tech Lead @ Fortune 500",
    content:
      "Just deployed our first AI agent in production. The productivity gains are remarkable - 40% reduction in routine tasks.",
    likes: 892,
    comments: 56,
  },
];

export function TrendDetailPanel({ trend, onClose }: TrendDetailPanelProps) {
  const { toast } = useToast();

  const handleOpenLink = (author: string) => {
    toast({
      title: "Opening External Link",
      description: `Opening post by ${author} in LinkedIn...`,
    });
  };

  return (
    <div className="fixed inset-y-0 right-0 w-[480px] max-w-full bg-card border-l border-border shadow-elevated z-50 animate-slide-in-right overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 bg-card border-b border-border p-5 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-lg font-semibold text-foreground">{trend.name}</h2>
            <StatusBadge status={trend.status} />
          </div>
          <p className="text-sm text-muted-foreground">{trend.category}</p>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div className="p-5 space-y-6">
        {/* Description */}
        <div>
          <h3 className="text-sm font-medium text-foreground mb-2">About this trend</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {trend.description ||
              "This trend represents a significant shift in professional discourse, with growing interest across multiple industries and company sizes. The momentum suggests continued growth in the coming weeks."}
          </p>
        </div>

        {/* Engagement Breakdown */}
        <div>
          <h3 className="text-sm font-medium text-foreground mb-3">Engagement Breakdown</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-secondary">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-accent" />
                <span className="text-xs text-muted-foreground">Momentum</span>
              </div>
              <span className="text-lg font-semibold text-foreground">{trend.momentum || 85}</span>
            </div>
            <div className="p-3 rounded-lg bg-secondary">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-4 h-4 text-accent" />
                <span className="text-xs text-muted-foreground">Engagement</span>
              </div>
              <span className="text-lg font-semibold text-foreground">{trend.engagement || 72}</span>
            </div>
            <div className="p-3 rounded-lg bg-secondary">
              <div className="flex items-center gap-2 mb-1">
                <MessageSquare className="w-4 h-4 text-accent" />
                <span className="text-xs text-muted-foreground">Comments</span>
              </div>
              <span className="text-lg font-semibold text-foreground">12.4K</span>
            </div>
            <div className="p-3 rounded-lg bg-secondary">
              <div className="flex items-center gap-2 mb-1">
                <Share2 className="w-4 h-4 text-accent" />
                <span className="text-xs text-muted-foreground">Shares</span>
              </div>
              <span className="text-lg font-semibold text-foreground">5.8K</span>
            </div>
          </div>
        </div>

        {/* Mini Timeline */}
        <div>
          <h3 className="text-sm font-medium text-foreground mb-3">Activity Timeline</h3>
          <div className="h-40 bg-secondary rounded-lg p-3">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timelineData}>
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                    fontSize: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--accent))"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sample Posts */}
        <div>
          <h3 className="text-sm font-medium text-foreground mb-3">Sample Posts</h3>
          <div className="space-y-3">
            {samplePosts.map((post) => (
              <div key={post.id} className="p-4 rounded-lg border border-border bg-secondary/30">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-medium text-foreground">{post.author}</p>
                    <p className="text-xs text-muted-foreground">{post.role}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleOpenLink(post.author)}>
                    <ExternalLink className="w-3 h-3" />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  {post.content}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{post.likes.toLocaleString()} likes</span>
                  <span>{post.comments} comments</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
