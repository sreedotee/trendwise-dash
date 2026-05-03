import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Filter, ChevronDown, Loader2 } from "lucide-react";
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
  description?: string;
}

const fetchGithubTrends = async (): Promise<Trend[]> => {
  const date = new Date();
  date.setMonth(date.getMonth() - 1);
  const dateStr = date.toISOString().split('T')[0];
  const res = await fetch(`https://api.github.com/search/repositories?q=created:>${dateStr}&sort=stars&order=desc&per_page=30`);
  if (!res.ok) throw new Error('Failed to fetch from GitHub');
  const data = await res.json();
  
  return data.items.map((repo: any, index: number) => ({
    id: repo.id.toString(),
    name: repo.name,
    category: repo.language || "Mixed",
    momentum: Math.min(100, Math.floor(repo.stargazers_count / 50) || 10),
    engagement: Math.min(100, Math.floor(repo.forks_count / 5) || 5),
    status: index < 5 ? "rising" : index < 15 ? "peaking" : "declining",
    description: repo.description || "No description provided."
  }));
};

export default function Trends() {
  const [selectedTrend, setSelectedTrend] = useState<Trend | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [statusFilter, setStatusFilter] = useState("All Statuses");

  const { data: trendsData = [], isLoading, isError } = useQuery({
    queryKey: ['githubTrends'],
    queryFn: fetchGithubTrends,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const categories = useMemo(() => {
    const cats = new Set(trendsData.map(t => t.category));
    return ["All Categories", ...Array.from(cats)].filter(Boolean);
  }, [trendsData]);

  const filteredTrends = useMemo(() => {
    return trendsData.filter((trend) => {
      const matchesSearch = trend.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === "All Categories" || trend.category === categoryFilter;
      const matchesStatus = statusFilter === "All Statuses" || trend.status === statusFilter.toLowerCase();
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [trendsData, searchQuery, categoryFilter, statusFilter]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Developer Trends (Live)</h1>
          <p className="text-muted-foreground">
            Explore trending repositories created in the last month on GitHub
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
                {categoryFilter}
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="max-h-64 overflow-y-auto">
              {categories.map(cat => (
                <DropdownMenuItem key={cat} onClick={() => setCategoryFilter(cat)}>
                  {cat}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                {statusFilter}
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setStatusFilter("All Statuses")}>All Statuses</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("Rising")}>Rising</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("Peaking")}>Peaking</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("Declining")}>Declining</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Data Table */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <table className="data-table">
            <thead>
              <tr>
                <th>Repository Name</th>
                <th>Language</th>
                <th>Star Momentum</th>
                <th>Fork Engagement</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="text-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto text-accent mb-4" />
                    <p className="text-muted-foreground">Fetching live data from GitHub...</p>
                  </td>
                </tr>
              ) : isError ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-status-declining">
                    Failed to fetch live trends. Please try again later.
                  </td>
                </tr>
              ) : filteredTrends.map((trend, index) => (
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
              {!isLoading && !isError && filteredTrends.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-muted-foreground">
                    No trends found matching your filters.
                  </td>
                </tr>
              )}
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
