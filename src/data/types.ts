export interface LinkedInPost {
  id: number;
  author: string;
  headline: string;
  location: string;
  followers: number;
  content: string;
  hashtags: string[];
  reactions: number;
  comments: number;
  views: number;
  media_type: string;
  sentiment: "positive" | "neutral" | "negative";
  sentiment_score: number;
  topics: string[];
  month: string; // e.g. "2024-01"
}

export interface TopicTrend {
  topic: string;
  months: { month: string; count: number; avg_reactions: number }[];
  total_posts: number;
  total_reactions: number;
  status: "rising" | "peaking" | "declining" | "stable";
}

export interface CreatorStat {
  author: string;
  headline: string;
  location: string;
  followers: number;
  post_count: number;
  total_reactions: number;
  total_comments: number;
  total_views: number;
  avg_engagement: number;
  top_topics: string[];
}

export interface SentimentByTopic {
  topic: string;
  positive: number;
  neutral: number;
  negative: number;
  total: number;
}

export interface KeywordStat {
  word: string;
  count: number;
  avg_reactions: number;
}
