import { useState } from "react";
import { Search, Filter, ChevronDown } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { TrendDetailPanel } from "@/components/trends/TrendDetailPanel";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Trend {
  id: string;
  name: string;
  category: string;
  momentum: number;
  engagement: number;
  status: "rising" | "peaking" | "declining";
}

const trendsData: Trend[] = [
  { id: "1", name: "AI Agents", category: "Technology", momentum: 92, engagement: 87, status: "rising" },
  { id: "2", name: "Remote Work 2.0", category: "Workplace", momentum: 78, engagement: 82, status: "rising" },
  { id: "3", name: "Sustainability Metrics", category: "ESG", momentum: 85, engagement: 71, status: "peaking" },
  { id: "4", name: "Skill-Based Hiring", category: "HR", momentum: 67, engagement: 65, status: "rising" },
  { id: "5", name: "GenAI Productivity", category: "Technology", momentum: 89, engagement: 91, status: "peaking" },
  { id: "6", name: "Leadership Burnout", category: "Management", momentum: 45, engagement: 58, status: "declining" },
  { id: "7", name: "Async Communication", category: "Workplace", momentum: 72, engagement: 69, status: "rising" },
  { id: "8", name: "DEI Initiatives", category: "HR", momentum: 38, engagement: 52, status: "declining" },
  { id: "9", name: "Cloud Migration", category: "Technology", momentum: 61, engagement: 74, status: "peaking" },
  { id: "10", name: "Employee Experience", category: "HR", momentum: 76, engagement: 68, status: "rising" },
];

export default function Trends() {
  const [selectedTrend, setSelectedTrend] = useState<Trend | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTrends = trendsData.filter((trend) =>
    trend.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Trends</h1>
          <p className="text-muted-foreground">
            Explore trending topics across LinkedIn's professional network
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search trends..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-card"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter className="w-4 h-4" />
                Category
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>All Categories</DropdownMenuItem>
              <DropdownMenuItem>Technology</DropdownMenuItem>
              <DropdownMenuItem>Workplace</DropdownMenuItem>
              <DropdownMenuItem>HR</DropdownMenuItem>
              <DropdownMenuItem>ESG</DropdownMenuItem>
              <DropdownMenuItem>Management</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                Status
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>All Statuses</DropdownMenuItem>
              <DropdownMenuItem>Rising</DropdownMenuItem>
              <DropdownMenuItem>Peaking</DropdownMenuItem>
              <DropdownMenuItem>Declining</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Data Table */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <table className="data-table">
            <thead>
              <tr>
                <th>Trend Name</th>
                <th>Category</th>
                <th>Momentum Score</th>
                <th>Engagement Score</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTrends.map((trend, index) => (
                <tr
                  key={trend.id}
                  onClick={() => setSelectedTrend(trend)}
                  className="cursor-pointer animate-fade-in"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <td className="font-medium text-foreground">{trend.name}</td>
                  <td className="text-muted-foreground">{trend.category}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full"
                          style={{ width: `${trend.momentum}%` }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground w-8">
                        {trend.momentum}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-chart-secondary rounded-full"
                          style={{ width: `${trend.engagement}%` }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground w-8">
                        {trend.engagement}
                      </span>
                    </div>
                  </td>
                  <td>
                    <StatusBadge status={trend.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Panel */}
      {selectedTrend && (
        <>
          <div
            className="fixed inset-0 bg-foreground/20 z-40"
            onClick={() => setSelectedTrend(null)}
          />
          <TrendDetailPanel
            trend={selectedTrend}
            onClose={() => setSelectedTrend(null)}
          />
        </>
      )}
    </DashboardLayout>
  );
}
