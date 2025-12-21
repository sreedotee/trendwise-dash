import { useState } from "react";
import { Search, Building2, TrendingUp, Users } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Sparkline } from "@/components/dashboard/Sparkline";

interface Company {
  id: string;
  name: string;
  industry: string;
  employees: string;
  posts: string;
  engagement: string;
  topTopics: string[];
  activityData: number[];
  trend: "up" | "down" | "neutral";
}

const companiesData: Company[] = [
  {
    id: "1",
    name: "Microsoft",
    industry: "Technology",
    employees: "221K",
    posts: "2.4K",
    engagement: "5.2%",
    topTopics: ["AI", "Cloud", "Productivity"],
    activityData: [12, 18, 22, 28, 35, 42, 48],
    trend: "up",
  },
  {
    id: "2",
    name: "Google",
    industry: "Technology",
    employees: "190K",
    posts: "1.9K",
    engagement: "4.8%",
    topTopics: ["AI", "Search", "Innovation"],
    activityData: [20, 22, 25, 28, 30, 32, 34],
    trend: "up",
  },
  {
    id: "3",
    name: "McKinsey & Company",
    industry: "Consulting",
    employees: "45K",
    posts: "1.2K",
    engagement: "6.1%",
    topTopics: ["Strategy", "Leadership", "Digital"],
    activityData: [15, 18, 20, 22, 24, 26, 28],
    trend: "up",
  },
  {
    id: "4",
    name: "Salesforce",
    industry: "Technology",
    employees: "73K",
    posts: "980",
    engagement: "4.5%",
    topTopics: ["CRM", "AI", "Customer Success"],
    activityData: [25, 24, 23, 22, 21, 20, 19],
    trend: "down",
  },
  {
    id: "5",
    name: "Deloitte",
    industry: "Professional Services",
    employees: "415K",
    posts: "1.5K",
    engagement: "3.9%",
    topTopics: ["Audit", "Consulting", "Tax"],
    activityData: [18, 19, 20, 21, 22, 23, 24],
    trend: "up",
  },
  {
    id: "6",
    name: "Amazon",
    industry: "E-commerce",
    employees: "1.5M",
    posts: "1.8K",
    engagement: "3.2%",
    topTopics: ["Logistics", "AWS", "Innovation"],
    activityData: [30, 32, 31, 33, 32, 34, 33],
    trend: "neutral",
  },
];

export default function Companies() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCompanies = companiesData.filter((company) =>
    company.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Companies</h1>
          <p className="text-muted-foreground">
            Analyze company posting behavior and engagement metrics
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search companies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-card"
          />
        </div>

        {/* Company Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCompanies.map((company, index) => (
            <div
              key={company.id}
              className="bg-card rounded-lg border border-border p-5 hover:shadow-md transition-shadow cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{company.name}</h3>
                    <p className="text-xs text-muted-foreground">{company.industry}</p>
                  </div>
                </div>
                <Sparkline data={company.activityData} trend={company.trend} width={60} height={20} />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                    <Users className="w-3 h-3" />
                    Employees
                  </div>
                  <p className="font-semibold text-foreground">{company.employees}</p>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                    <TrendingUp className="w-3 h-3" />
                    Posts
                  </div>
                  <p className="font-semibold text-foreground">{company.posts}</p>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Engagement</div>
                  <p className="font-semibold text-foreground">{company.engagement}</p>
                </div>
              </div>

              {/* Top Topics */}
              <div>
                <p className="text-xs text-muted-foreground mb-2">Top Topics</p>
                <div className="flex flex-wrap gap-1">
                  {company.topTopics.map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-0.5 rounded-full bg-secondary text-xs font-medium text-foreground"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
