import { TrendingUp, TrendingDown, Activity } from "lucide-react";

interface StatusBadgeProps {
  status: "rising" | "peaking" | "declining";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = {
    rising: {
      label: "Rising",
      icon: TrendingUp,
      className: "status-badge status-rising",
    },
    peaking: {
      label: "Peaking",
      icon: Activity,
      className: "status-badge status-peaking",
    },
    declining: {
      label: "Declining",
      icon: TrendingDown,
      className: "status-badge status-declining",
    },
  };

  const { label, icon: Icon, className } = config[status];

  return (
    <span className={className}>
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
}
