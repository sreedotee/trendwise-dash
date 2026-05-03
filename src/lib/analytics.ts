import {
  posts,
  topicTrends,
  creatorStats,
  sentimentByTopic,
  topKeywords,
  summary,
} from "@/data/posts_data";

export { posts, topicTrends, creatorStats, sentimentByTopic, topKeywords, summary };

export function formatNum(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

export function getEngagementRate(reactions: number, comments: number, followers: number): number {
  if (!followers) return 0;
  return parseFloat((((reactions + comments) / followers) * 100).toFixed(2));
}

// ─── Sentiment over time ───────────────────────────────────────────────────

export interface SentimentOverTime {
  month: string;
  positive: number;
  neutral: number;
  negative: number;
}

export function getSentimentOverTime(): SentimentOverTime[] {
  const map: Record<string, { positive: number; neutral: number; negative: number }> = {};
  for (const p of posts) {
    if (!map[p.month]) map[p.month] = { positive: 0, neutral: 0, negative: 0 };
    map[p.month][p.sentiment]++;
  }
  return Object.entries(map)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, counts]) => ({ month, ...counts }));
}

// ─── Engagement over time ──────────────────────────────────────────────────

export interface EngagementOverTime {
  month: string;
  posts: number;
  reactions: number;
  comments: number;
  views: number;
}

export function getEngagementOverTime(): EngagementOverTime[] {
  const map: Record<string, { posts: number; reactions: number; comments: number; views: number }> = {};
  for (const p of posts) {
    if (!map[p.month]) map[p.month] = { posts: 0, reactions: 0, comments: 0, views: 0 };
    map[p.month].posts++;
    map[p.month].reactions += p.reactions;
    map[p.month].comments += p.comments;
    map[p.month].views += p.views;
  }
  return Object.entries(map)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, v]) => ({ month, ...v }));
}

// ─── Top topics by post count ──────────────────────────────────────────────

export function getTopTopics(limit = 10) {
  return [...topicTrends]
    .sort((a, b) => b.total_posts - a.total_posts)
    .slice(0, limit);
}

// ─── Post volume by media type ─────────────────────────────────────────────

export interface MediaTypeStat {
  type: string;
  count: number;
}

export function getMediaTypeStats(): MediaTypeStat[] {
  const map: Record<string, number> = {};
  for (const p of posts) {
    const t = p.media_type || "Unknown";
    map[t] = (map[t] || 0) + 1;
  }
  return Object.entries(map)
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count);
}

// ─── CSV export ────────────────────────────────────────────────────────────

export function downloadCsv(filename: string, rows: Record<string, unknown>[]) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const escape = (v: unknown) => {
    const s = String(v ?? "").replace(/"/g, '""');
    return /[,"\n]/.test(s) ? `"${s}"` : s;
  };
  const csv = [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => escape(r[h])).join(",")),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
