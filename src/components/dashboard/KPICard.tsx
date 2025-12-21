import { ReactNode } from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: ReactNode;
}

export function KPICard({ title, value, change, changeLabel, icon }: KPICardProps) {
  const isPositive = change > 0;
  const isNeutral = change === 0;

  return (
    <div className="kpi-card animate-fade-in">
      <div className="flex items-start justify-between mb-3">
        <div className="p-2 rounded-lg bg-secondary">
          {icon}
        </div>
        <div
          className={`flex items-center gap-1 text-xs font-medium ${
            isPositive
              ? "text-status-rising"
              : isNeutral
              ? "text-muted-foreground"
              : "text-status-declining"
          }`}
        >
          {isPositive ? (
            <TrendingUp className="w-3 h-3" />
          ) : isNeutral ? (
            <Minus className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          {isPositive && "+"}
          {change}%
        </div>
      </div>
      <div className="space-y-1">
        <h3 className="text-2xl font-bold text-foreground">{value}</h3>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{changeLabel}</p>
      </div>
    </div>
  );
}
