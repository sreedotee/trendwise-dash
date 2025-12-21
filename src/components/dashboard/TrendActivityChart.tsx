import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { date: "Jan 1", posts: 2400, engagement: 1800, velocity: 45 },
  { date: "Jan 5", posts: 2800, engagement: 2100, velocity: 52 },
  { date: "Jan 10", posts: 3200, engagement: 2400, velocity: 58 },
  { date: "Jan 15", posts: 2900, engagement: 2200, velocity: 51 },
  { date: "Jan 20", posts: 3800, engagement: 3100, velocity: 68 },
  { date: "Jan 25", posts: 4200, engagement: 3400, velocity: 72 },
  { date: "Jan 30", posts: 3900, engagement: 3200, velocity: 65 },
  { date: "Feb 4", posts: 4500, engagement: 3800, velocity: 78 },
  { date: "Feb 9", posts: 4800, engagement: 4100, velocity: 82 },
  { date: "Feb 14", posts: 5200, engagement: 4500, velocity: 88 },
  { date: "Feb 19", posts: 4900, engagement: 4200, velocity: 84 },
  { date: "Feb 24", posts: 5400, engagement: 4700, velocity: 91 },
];

export function TrendActivityChart() {
  return (
    <div className="chart-container">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="section-header mb-1">Trend Activity Over Time</h3>
          <p className="text-sm text-muted-foreground">
            Posts analyzed and engagement patterns
          </p>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-chart-primary" />
            <span className="text-muted-foreground">Posts</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-chart-secondary" />
            <span className="text-muted-foreground">Engagement</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPosts" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--chart-primary))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--chart-primary))" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--chart-secondary))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--chart-secondary))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
          <XAxis
            dataKey="date"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              boxShadow: "var(--shadow-md)",
            }}
            labelStyle={{ color: "hsl(var(--foreground))" }}
          />
          <Area
            type="monotone"
            dataKey="posts"
            stroke="hsl(var(--chart-primary))"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorPosts)"
          />
          <Area
            type="monotone"
            dataKey="engagement"
            stroke="hsl(var(--chart-secondary))"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorEngagement)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
