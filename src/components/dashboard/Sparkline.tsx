interface SparklineProps {
  data: number[];
  trend: "up" | "down" | "neutral";
  width?: number;
  height?: number;
}

export function Sparkline({ data, trend, width = 80, height = 24 }: SparklineProps) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - min) / range) * height;
      return `${x},${y}`;
    })
    .join(" ");

  const strokeColor =
    trend === "up"
      ? "hsl(var(--status-rising))"
      : trend === "down"
      ? "hsl(var(--status-declining))"
      : "hsl(var(--muted-foreground))";

  return (
    <svg width={width} height={height} className="overflow-visible">
      <polyline
        points={points}
        fill="none"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
