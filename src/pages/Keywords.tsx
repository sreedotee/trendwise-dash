import { useState, useMemo } from "react";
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
  companySize: string;
}

const keywordsData: Keyword[] = [
  { id: "1", keyword: "artificial intelligence", mentions: "245.3K", engagement: "4.2%", trend: "up", change: 34, industry: "Technology", companySize: "1000+ employees" },
  { id: "2", keyword: "machine learning", mentions: "189.7K", engagement: "3.8%", trend: "up", change: 22, industry: "Technology", companySize: "1000+ employees" },
  { id: "3", keyword: "remote work", mentions: "156.2K", engagement: "5.1%", trend: "up", change: 18, industry: "General", companySize: "51-200 employees" },
  { id: "4", keyword: "leadership", mentions: "142.8K", engagement: "3.5%", trend: "neutral", change: 2, industry: "Management", companySize: "201-1000 employees" },
  { id: "5", keyword: "hiring", mentions: "134.5K", engagement: "4.7%", trend: "up", change: 15, industry: "HR", companySize: "51-200 employees" },
  { id: "6", keyword: "sustainability", mentions: "98.4K", engagement: "3.2%", trend: "up", change: 28, industry: "ESG", companySize: "1000+ employees" },
  { id: "7", keyword: "layoffs", mentions: "87.2K", engagement: "6.8%", trend: "down", change: -12, industry: "General", companySize: "1000+ employees" },
  { id: "8", keyword: "productivity", mentions: "76.9K", engagement: "3.9%", trend: "up", change: 8, industry: "Workplace", companySize: "1-50 employees" },
  { id: "9", keyword: "innovation", mentions: "72.3K", engagement: "2.8%", trend: "down", change: -5, industry: "General", companySize: "201-1000 employees" },
  { id: "10", keyword: "career growth", mentions: "68.7K", engagement: "4.4%", trend: "up", change: 11, industry: "Career", companySize: "1-50 employees" },
];

export default function Keywords() {
  const [searchQuery, setSearchQuery] = useState("");
  const [industryFilter, setIndustryFilter] = useState("All Industries");
  const [sizeFilter, setSizeFilter] = useState("All Sizes");

  const filteredKeywords = useMemo(() => {
    return keywordsData.filter((kw) => {
      const matchesSearch = kw.keyword.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesIndustry = industryFilter === "All Industries" || kw.industry === industryFilter || (industryFilter === "Finance" || industryFilter === "Healthcare" || industryFilter === "Marketing" ? false : false); // Handle mock mismatch gracefully or extend data
      const matchesSize = sizeFilter === "All Sizes" || kw.companySize === sizeFilter;
      return matchesSearch && matchesIndustry && matchesSize;
    });
  }, [searchQuery, industryFilter, sizeFilter]);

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
                {industryFilter}
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setIndustryFilter("All Industries")}>All Industries</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIndustryFilter("Technology")}>Technology</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIndustryFilter("Finance")}>Finance</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIndustryFilter("Healthcare")}>Healthcare</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIndustryFilter("Marketing")}>Marketing</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIndustryFilter("HR")}>HR</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                {sizeFilter === "All Sizes" ? "Company Size" : sizeFilter}
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setSizeFilter("All Sizes")}>All Sizes</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSizeFilter("1-50 employees")}>1-50 employees</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSizeFilter("51-200 employees")}>51-200 employees</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSizeFilter("201-1000 employees")}>201-1000 employees</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSizeFilter("1000+ employees")}>1000+ employees</DropdownMenuItem>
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
              {filteredKeywords.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-muted-foreground">
                    No keywords found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
