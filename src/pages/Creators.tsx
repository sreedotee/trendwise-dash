import { useState } from "react";
import { Search, Users, MessageSquare, Heart, TrendingUp } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Sparkline } from "@/components/dashboard/Sparkline";

interface Creator {
  id: string;
  name: string;
  title: string;
  company: string;
  followers: string;
  posts: number;
  avgEngagement: string;
  topTopics: string[];
  activityData: number[];
  trend: "up" | "down" | "neutral";
}

const creatorsData: Creator[] = [
  {
    id: "1",
    name: "Sarah Chen",
    title: "VP of Engineering",
    company: "TechCorp",
    followers: "245K",
    posts: 156,
    avgEngagement: "8.2%",
    topTopics: ["AI", "Leadership", "Engineering"],
    activityData: [12, 18, 25, 32, 38, 45, 52],
    trend: "up",
  },
  {
    id: "2",
    name: "Marcus Johnson",
    title: "Founder & CEO",
    company: "StartupXYZ",
    followers: "189K",
    posts: 203,
    avgEngagement: "6.5%",
    topTopics: ["Startups", "Fundraising", "Growth"],
    activityData: [20, 22, 24, 26, 28, 30, 32],
    trend: "up",
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    title: "Head of People",
    company: "GlobalCo",
    followers: "156K",
    posts: 98,
    avgEngagement: "9.1%",
    topTopics: ["HR", "Culture", "Remote Work"],
    activityData: [25, 28, 30, 32, 35, 38, 40],
    trend: "up",
  },
  {
    id: "4",
    name: "David Kim",
    title: "Product Director",
    company: "BigTech",
    followers: "134K",
    posts: 145,
    avgEngagement: "5.8%",
    topTopics: ["Product", "Strategy", "AI"],
    activityData: [30, 28, 26, 24, 22, 20, 18],
    trend: "down",
  },
  {
    id: "5",
    name: "Lisa Wang",
    title: "CMO",
    company: "BrandCo",
    followers: "112K",
    posts: 178,
    avgEngagement: "7.3%",
    topTopics: ["Marketing", "Branding", "Content"],
    activityData: [15, 18, 20, 22, 24, 26, 28],
    trend: "up",
  },
  {
    id: "6",
    name: "James Miller",
    title: "CTO",
    company: "InnovateTech",
    followers: "98K",
    posts: 87,
    avgEngagement: "10.2%",
    topTopics: ["Engineering", "Architecture", "DevOps"],
    activityData: [22, 24, 25, 26, 27, 28, 29],
    trend: "up",
  },
];

export default function Creators() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCreators = creatorsData.filter(
    (creator) =>
      creator.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Creators</h1>
          <p className="text-muted-foreground">
            Discover top LinkedIn creators and their content performance
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search creators..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-card"
          />
        </div>

        {/* Data Table */}
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <table className="data-table">
            <thead>
              <tr>
                <th>Creator</th>
                <th>Followers</th>
                <th>Posts</th>
                <th>Avg Engagement</th>
                <th>Top Topics</th>
                <th>Activity</th>
              </tr>
            </thead>
            <tbody>
              {filteredCreators.map((creator, index) => (
                <tr
                  key={creator.id}
                  className="cursor-pointer animate-fade-in"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-semibold">
                        {creator.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{creator.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {creator.title} @ {creator.company}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <Users className="w-3 h-3 text-muted-foreground" />
                      <span className="text-muted-foreground">{creator.followers}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-3 h-3 text-muted-foreground" />
                      <span className="text-muted-foreground">{creator.posts}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <Heart className="w-3 h-3 text-status-rising" />
                      <span className="font-medium text-status-rising">
                        {creator.avgEngagement}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="flex flex-wrap gap-1">
                      {creator.topTopics.slice(0, 2).map((topic) => (
                        <span
                          key={topic}
                          className="px-2 py-0.5 rounded-full bg-secondary text-xs font-medium text-foreground"
                        >
                          {topic}
                        </span>
                      ))}
                      {creator.topTopics.length > 2 && (
                        <span className="text-xs text-muted-foreground">
                          +{creator.topTopics.length - 2}
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    <Sparkline
                      data={creator.activityData}
                      trend={creator.trend}
                      width={80}
                      height={24}
                    />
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
