import { X, Building2, Users, MapPin, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/dashboard/StatusBadge";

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

export function TrendDetailPanel({ trend, onClose }: TrendDetailPanelProps) {
  return (
    <div className="fixed inset-y-0 right-0 w-[420px] max-w-full bg-card border-l border-border shadow-elevated z-50 animate-slide-in-right overflow-y-auto">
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

      <div className="p-5 space-y-5">
        {/* Company description */}
        {trend.description && (
          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">About</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {trend.description}
            </p>
          </div>
        )}

        {/* Metrics */}
        <div>
          <h3 className="text-sm font-medium text-foreground mb-3">Dataset Metrics</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-secondary">
              <div className="flex items-center gap-2 mb-1">
                <Building2 className="w-4 h-4 text-accent" />
                <span className="text-xs text-muted-foreground">Follower Momentum</span>
              </div>
              <span className="text-lg font-semibold text-foreground">{trend.momentum}</span>
              <span className="text-xs text-muted-foreground ml-1">/ 100</span>
            </div>
            <div className="p-3 rounded-lg bg-secondary">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-4 h-4 text-accent" />
                <span className="text-xs text-muted-foreground">Engagement Score</span>
              </div>
              <span className="text-lg font-semibold text-foreground">{trend.engagement}</span>
              <span className="text-xs text-muted-foreground ml-1">/ 100</span>
            </div>
          </div>
        </div>

        {/* Score explanation */}
        <div className="p-4 rounded-lg bg-secondary/50 border border-border">
          <div className="flex items-start gap-2">
            <Briefcase className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-medium text-foreground mb-1">How scores are calculated</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong>Follower Momentum</strong> is derived from the company's absolute follower count relative to the largest accounts in the dataset (log scale).<br /><br />
                <strong>Engagement Score</strong> is a relative ranking within the dataset — companies with more followers and larger employee counts score higher.
              </p>
            </div>
          </div>
        </div>

        {/* Industry tag */}
        <div>
          <h3 className="text-sm font-medium text-foreground mb-2">Industry</h3>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <span className="px-3 py-1.5 rounded-lg bg-secondary text-sm font-medium text-foreground">
              {trend.category}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
