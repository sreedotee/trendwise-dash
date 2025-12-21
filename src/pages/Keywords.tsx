import { useState } from "react";
import { Search, Filter, ChevronDown, ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Keyword {
  id: string;
  keyword: string;
  mentions: string;
  engagement: string;
  trend: "up" | "down" | "neutral";
  change: number;
  industry: string;
}

const keywordsData: Keyword[] = [
  { id: "1", keyword: "artificial intelligence", mentions: "245.3K", engagement: "4.2%", trend: "up", change: 34, industry: "Technology" },
  { id: "2", keyword: "machine learning", mentions: "189.7K", engagement: "3.8%", trend: "up", change: 22, industry: "Technology" },
  { id: "3", keyword: "remote work", mentions: "156.2K", engagement: "5.1%", trend: "up", change: 18, industry: "General" },
  { id: "4", keyword: "leadership", mentions: "142.8K", engagement: "3.5%", trend: "neutral", change: 2, industry: "Management" },
  { id: "5", keyword: "hiring", mentions: "134.5K", engagement: "4.7%", trend: "up", change: 15, industry: "HR" },
  { id: "6", keyword: "sustainability", mentions: "98.4K", engagement: "3.2%", trend: "up", change: 28, industry: "ESG" },
  { id: "7", keyword: "layoffs", mentions: "87.2K", engagement: "6.8%", trend: "down", change: -12, industry: "General" },
  { id: "8", keyword: "productivity", mentions: "76.9K", engagement: "3.9%", trend: "up", change: 8, industry: "Workplace" },
  { id: "9", keyword: "innovation", mentions: "72.3K", engagement: "2.8%", trend: "down", change: -5, industry: "General" },
  { id: "10", keyword: "career growth", mentions: "68.7K", engagement: "4.4%", trend: "up", change: 11, industry: "Career" },
];

export default function Keywords() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredKeywords = keywordsData.filter((kw) =>
    kw.keyword.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Keywords</h1>
          <p className="text-muted-foreground">
            Track keyword performance and mention frequency across LinkedIn
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-card"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter className="w-4 h-4" />
                Industry
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>All Industries</DropdownMenuItem>
              <DropdownMenuItem>Technology</DropdownMenuItem>
              <DropdownMenuItem>Finance</DropdownMenuItem>
              <DropdownMenuItem>Healthcare</DropdownMenuItem>
              <DropdownMenuItem>Marketing</DropdownMenuItem>
              <DropdownMenuItem>HR</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                Company Size
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>All Sizes</DropdownMenuItem>
              <DropdownMenuItem>1-50 employees</DropdownMenuItem>
              <DropdownMenuItem>51-200 employees</DropdownMenuItem>
              <DropdownMenuItem>201-1000 employees</DropdownMenuItem>
              <DropdownMenuItem>1000+ employees</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Data Table */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <table className="data-table">
            <thead>
              <tr>
                <th>Keyword</th>
                <th>Mentions</th>
                <th>Avg Engagement</th>
                <th>Industry</th>
                <th>Trend Direction</th>
              </tr>
            </thead>
            <tbody>
              {filteredKeywords.map((kw, index) => (
                <tr
                  key={kw.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <td className="font-medium text-foreground">{kw.keyword}</td>
                  <td className="text-muted-foreground">{kw.mentions}</td>
                  <td className="text-muted-foreground">{kw.engagement}</td>
                  <td>
                    <span className="px-2 py-1 rounded-md bg-secondary text-xs font-medium text-foreground">
                      {kw.industry}
                    </span>
                  </td>
                  <td>
                    <div
                      className={`flex items-center gap-1 text-sm font-medium ${
                        kw.trend === "up"
                          ? "text-status-rising"
                          : kw.trend === "down"
                          ? "text-status-declining"
                          : "text-muted-foreground"
                      }`}
                    >
                      {kw.trend === "up" ? (
                        <ArrowUpRight className="w-4 h-4" />
                      ) : kw.trend === "down" ? (
                        <ArrowDownRight className="w-4 h-4" />
                      ) : (
                        <Minus className="w-4 h-4" />
                      )}
                      {kw.change > 0 && "+"}
                      {kw.change}%
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
