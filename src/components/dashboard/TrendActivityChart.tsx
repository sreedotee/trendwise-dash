import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { getEngagementOverTime } from "@/lib/analytics";

const data = getEngagementOverTime();

export function TrendActivityChart() {
  return (
    <div className="chart-container">
      <div className="mb-6">
        <h3 className="section-header mb-1">Engagement Over Time</h3>
        <p className="text-sm text-muted-foreground">
          Monthly post volume, reactions, and comments across the dataset
        </p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
            angle={-30}
            textAnchor="end"
            height={40}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
            }}
          />
          <Legend />
          <Line type="monotone" dataKey="posts"     stroke="hsl(var(--chart-primary))"    strokeWidth={2} dot={false} name="Posts" />
          <Line type="monotone" dataKey="reactions" stroke="hsl(var(--status-rising))"    strokeWidth={2} dot={false} name="Reactions" />
          <Line type="monotone" dataKey="comments"  stroke="hsl(var(--chart-secondary))"  strokeWidth={2} dot={false} name="Comments" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
