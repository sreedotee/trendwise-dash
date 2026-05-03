import { Sparkline } from "./Sparkline";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";

interface Topic {
  id: string;
  name: string;
  category: string;
  growth: number;
  mentions: string;
  data: number[];
}

const topics: Topic[] = [
  {
    id: "1",
    name: "AI Agents",
    category: "Technology",
    growth: 234,
    mentions: "45.2K",
    data: [10, 15, 22, 28, 35, 45, 58, 72],
  },
  {
    id: "2",
    name: "Remote Work 2.0",
    category: "Workplace",
    growth: 156,
    mentions: "32.1K",
    data: [8, 12, 18, 24, 30, 38, 42, 48],
  },
  {
    id: "3",
    name: "Sustainability Metrics",
    category: "ESG",
    growth: 89,
    mentions: "28.7K",
    data: [15, 18, 22, 25, 28, 32, 35, 38],
  },
  {
    id: "4",
    name: "Skill-Based Hiring",
    category: "HR",
    growth: 67,
    mentions: "21.4K",
    data: [12, 14, 16, 19, 22, 25, 28, 30],
  },
  {
    id: "5",
    name: "GenAI Productivity",
    category: "Technology",
    growth: 45,
    mentions: "18.9K",
    data: [20, 22, 24, 25, 26, 27, 28, 29],
  },
  {
    id: "6",
    name: "Leadership Burnout",
    category: "Management",
    growth: -12,
    mentions: "15.3K",
    data: [30, 28, 26, 25, 24, 22, 21, 20],
  },
];

interface RisingTopicsProps {
  onSelectTopic?: (topic: Topic) => void;
}

export function RisingTopics({ onSelectTopic }: RisingTopicsProps) {
  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-5 border-b border-border">
        <h3 className="section-header mb-1">Top Rising Topics</h3>
        <p className="text-sm text-muted-foreground">
          Trending topics with highest momentum this period
        </p>
      </div>
      <div className="divide-y divide-border">
        {topics.map((topic, index) => (
          <div
            key={topic.id}
            className="p-4 flex items-center gap-4 hover:bg-secondary/30 transition-colors cursor-pointer animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
            onClick={() => onSelectTopic && onSelectTopic(topic)}
          >
            <div className="w-8 text-sm font-medium text-muted-foreground">
              #{index + 1}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-foreground truncate">
                {topic.name}
              </h4>
              <p className="text-sm text-muted-foreground">{topic.category}</p>
            </div>
            <div className="text-right mr-4">
              <div className="text-sm font-medium text-foreground">
                {topic.mentions}
              </div>
              <div className="text-xs text-muted-foreground">mentions</div>
            </div>
            <Sparkline
              data={topic.data}
              trend={topic.growth > 0 ? "up" : topic.growth < 0 ? "down" : "neutral"}
            />
            <div
              className={`flex items-center gap-1 min-w-[80px] justify-end text-sm font-medium ${
                topic.growth > 0
                  ? "text-status-rising"
                  : topic.growth < 0
                  ? "text-status-declining"
                  : "text-muted-foreground"
              }`}
            >
              {topic.growth > 0 ? (
                <ArrowUpRight className="w-4 h-4" />
              ) : topic.growth < 0 ? (
                <ArrowDownRight className="w-4 h-4" />
              ) : (
                <Minus className="w-4 h-4" />
              )}
              {topic.growth > 0 && "+"}
              {topic.growth}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
