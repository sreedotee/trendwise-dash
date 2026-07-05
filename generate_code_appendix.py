"""
Generate Code Implementation Appendix — LinkedIn Trend Analytics Dashboard
~10 pages of key source code, formatted to match the GLEC mini-project report style.
"""

from docx import Document
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

doc = Document()

for section in doc.sections:
    section.top_margin    = Inches(1.0)
    section.bottom_margin = Inches(1.0)
    section.left_margin   = Inches(1.25)
    section.right_margin  = Inches(1.0)

def set_font(run, size=12, bold=False, italic=False):
    run.font.name   = "Times New Roman"
    run.font.size   = Pt(size)
    run.font.bold   = bold
    run.font.italic = italic

def add_para(text="", bold=False, size=12, align="justify",
             space_before=0, space_after=6):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(space_before)
    p.paragraph_format.space_after  = Pt(space_after)
    if align == "center": p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    elif align == "left": p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    else:                 p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    if text:
        r = p.add_run(text)
        set_font(r, size=size, bold=bold)
    return p

def add_heading(text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(18)
    p.paragraph_format.space_after  = Pt(6)
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p.add_run(text)
    set_font(r, size=14, bold=True)

def add_sub(text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after  = Pt(3)
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    r = p.add_run(text)
    set_font(r, size=11, bold=True, italic=True)

def add_code(text):
    for line in text.split("\n"):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after  = Pt(0)
        p.paragraph_format.left_indent  = Inches(0.25)
        r = p.add_run(line if line.strip() else " ")
        r.font.name = "Courier New"
        r.font.size = Pt(8.5)
        p.alignment = WD_ALIGN_PARAGRAPH.LEFT

def page_break():
    doc.add_page_break()

# ══════════════════════════════════════════════════════════════════════════════
# HEADER
# ══════════════════════════════════════════════════════════════════════════════
add_heading("CHAPTER-5 (EXTENDED): SOURCE CODE IMPLEMENTATION")
add_para(
    "This section presents the key executable source code for the LinkedIn Trend Analytics Dashboard, "
    "organized into the Python analysis engine (Section A) and the React/TypeScript frontend (Section B).",
    size=12, align="justify", space_after=8
)

# ══════════════════════════════════════════════════════════════════════════════
# SECTION A — PYTHON PIPELINE
# ══════════════════════════════════════════════════════════════════════════════
add_sub("A.1  Data Loading and Cleaning  (analysis_engine/process_data.py — Stages 1–2)")
add_code(
"""import pandas as pd, numpy as np, json, re
from collections import Counter
from datetime import datetime
from dateutil.relativedelta import relativedelta
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

# Stage 1 — Load
df = pd.read_csv("influencers_data.csv", index_col=0, low_memory=False,
                 dtype={"reactions": "Int64", "comments": "Int64"})
print(f"Raw rows: {len(df)}")

# Stage 2 — Clean
df = df.dropna(subset=["content"])
df = df[df["content"].str.strip() != ""]
df["reactions"] = pd.to_numeric(df["reactions"], errors="coerce").fillna(0).astype(int)
df["comments"]  = pd.to_numeric(df["comments"],  errors="coerce").fillna(0).astype(int)
df["followers"] = pd.to_numeric(df["followers"],  errors="coerce").fillna(0).astype(int)
for col in ["name","headline","location","media_type","hashtags","time_spent"]:
    df[col] = df[col].fillna("").astype(str)
df = df.reset_index(drop=True)
df["id"] = df.index
print(f"Clean rows: {len(df)}")"""
)

add_sub("A.2  Hashtag Parsing and Temporal Reconstruction  (Stages 3–4)")
add_code(
"""# Stage 3 — Parse hashtags
def parse_hashtags(raw):
    if not raw or raw.strip() in ("", "[]", "nan"):
        return []
    tags = re.findall(r"#([a-zA-Z][a-zA-Z0-9]+)", raw)
    return [t.lower() for t in tags if len(t) > 2]

df["topics"] = df["hashtags"].apply(parse_hashtags)

# Stage 4 — Convert time_spent to approximate calendar month
COLLECTION = datetime(2021, 9, 6)

def to_month(ts):
    ts = str(ts).lower().strip()
    try:
        m = re.search(r"(\\d+)\\s*(day|week|month|year)", ts)
        if not m:
            return COLLECTION.strftime("%Y-%m")
        n, unit = int(m.group(1)), m.group(2)
        if   unit == "day":   d = COLLECTION - relativedelta(days=n)
        elif unit == "week":  d = COLLECTION - relativedelta(weeks=n)
        elif unit == "month": d = COLLECTION - relativedelta(months=n)
        else:                 d = COLLECTION - relativedelta(years=n)
        return d.strftime("%Y-%m")
    except:
        return COLLECTION.strftime("%Y-%m")

df["month"] = df["time_spent"].apply(to_month)"""
)

add_sub("A.3  VADER Sentiment Analysis  (Stage 5)")
add_code(
"""# Stage 5 — VADER Sentiment
analyzer = SentimentIntensityAnalyzer()

def get_sentiment(text):
    score = analyzer.polarity_scores(str(text))["compound"]
    if score >= 0.05:   return "positive", round(score, 4)
    elif score <= -0.05: return "negative", round(score, 4)
    return "neutral", round(score, 4)

sentiments        = df["content"].apply(lambda x: pd.Series(get_sentiment(x)))
df["sentiment"]   = sentiments[0]
df["sentiment_score"] = sentiments[1]

dist = df["sentiment"].value_counts()
print(f"Positive: {dist.get('positive',0)}  "
      f"Neutral: {dist.get('neutral',0)}  "
      f"Negative: {dist.get('negative',0)}")"""
)

add_sub("A.4  Topic Trend Classification  (Stage 6)")
add_code(
"""# Stage 6 — Topic trends with linear regression
all_months = sorted(df["month"].unique())
all_tags   = [t for tags in df["topics"] for t in tags]
top_tags   = [t for t,_ in Counter(all_tags).most_common(30)
              if Counter(all_tags)[t] >= 5]

def classify_trend(counts):
    counts = list(counts)
    if len(counts) < 3: return "stable"
    slope = np.polyfit(np.arange(len(counts)), counts, 1)[0]
    if slope > 0.3:    return "rising"
    elif slope < -0.3: return "declining"
    if int(np.argmax(counts)) >= len(counts) - 2: return "peaking"
    return "stable"

topic_trends = []
for tag in top_tags:
    mask   = df["topics"].apply(lambda tags: tag in tags)
    tag_df = df[mask]
    if len(tag_df) < 5: continue
    monthly = tag_df.groupby("month").agg(
        count=("id","count"), avg_reactions=("reactions","mean")
    ).reindex(all_months, fill_value=0).round(1)
    topic_trends.append({
        "topic":           tag,
        "months":          [{"month": m, "count": int(monthly.loc[m,"count"]),
                             "avg_reactions": float(monthly.loc[m,"avg_reactions"])}
                            for m in all_months],
        "total_posts":     int(len(tag_df)),
        "total_reactions": int(tag_df["reactions"].sum()),
        "status":          classify_trend(monthly["count"].values),
    })"""
)

page_break()

add_sub("A.5  Creator Aggregation and Keyword Extraction  (Stages 7–8)")
add_code(
"""# Stage 7 — Creator stats
creator_grp = df.groupby("name").agg(
    headline       =("headline",  "first"),
    location       =("location",  "first"),
    followers      =("followers", "first"),
    post_count     =("id",        "count"),
    total_reactions=("reactions", "sum"),
    total_comments =("comments",  "sum"),
).reset_index()
creator_grp["avg_engagement"] = (
    (creator_grp["total_reactions"] + creator_grp["total_comments"])
    / creator_grp["post_count"]
).round(1)
creator_top_topics = df.groupby("name")["topics"].apply(
    lambda rows: [t for t,_ in
                  Counter([tag for tags in rows for tag in tags]).most_common(3)]
)
creator_grp["top_topics"] = creator_grp["name"].map(creator_top_topics).apply(
    lambda x: x if isinstance(x, list) else []
)
creator_grp = creator_grp.sort_values("total_reactions", ascending=False).head(50)

# Stage 8 — Keyword extraction
STOP = {
    "the","and","for","with","this","that","from","have","are","was","were",
    "will","can","not","all","also","more","just","know","get","like","time",
    "work","share","post","linkedin","follow","https","http","www","com","amp"
}
def keywords(text):
    return [w for w in re.findall(r"\\b[a-z]{4,}\\b", str(text).lower())
            if w not in STOP]

df["kws"] = df["content"].apply(keywords)
kw_cnt    = Counter([w for kws in df["kws"] for w in kws])
kw_react  = {}
for _, row in df.iterrows():
    for w in set(row["kws"]):
        kw_react.setdefault(w, []).append(row["reactions"])
top_keywords = [
    {"word": w, "count": kw_cnt[w],
     "avg_reactions": round(float(np.mean(kw_react[w])), 1)}
    for w, _ in kw_cnt.most_common(60) if kw_cnt[w] >= 20
][:50]"""
)

add_sub("A.6  Summary Statistics and TypeScript Export  (Stages 9–12)")
add_code(
"""# Stage 9 — Sentiment by topic
sentiment_by_topic = []
for t in topic_trends[:15]:
    mask = df["topics"].apply(lambda tags: t["topic"] in tags)
    vc   = df[mask]["sentiment"].value_counts()
    sentiment_by_topic.append({
        "topic":    t["topic"],
        "positive": int(vc.get("positive", 0)),
        "neutral":  int(vc.get("neutral",  0)),
        "negative": int(vc.get("negative", 0)),
        "total":    int(mask.sum()),
    })

# Stage 10 — Summary
dist_full = df["sentiment"].value_counts()
summary = {
    "total_posts":            int(len(df)),
    "total_reactions":        int(df["reactions"].sum()),
    "total_comments":         int(df["comments"].sum()),
    "avg_reactions_per_post": round(float(df["reactions"].mean()), 1),
    "avg_comments_per_post":  round(float(df["comments"].mean()),  1),
    "unique_authors":         int(df["name"].nunique()),
    "unique_topics":          len(topic_trends),
    "date_range": {"start": all_months[0], "end": all_months[-1]},
    "sentiment_distribution": {
        "positive": int(dist_full.get("positive", 0)),
        "neutral":  int(dist_full.get("neutral",  0)),
        "negative": int(dist_full.get("negative", 0)),
    }
}

# Stage 11 — Top 500 posts sample
top_posts = df.nlargest(500, "reactions")[
    ["id","name","headline","location","followers","content",
     "topics","reactions","comments","media_type","sentiment","sentiment_score","month"]
].copy()
top_posts["content"] = top_posts["content"].str[:400]

# Stage 12 — Write TypeScript
ts = f\"\"\"// AUTO-GENERATED — do not edit manually
import type {{ LinkedInPost, TopicTrend, CreatorStat,
             SentimentByTopic, KeywordStat }} from "./types";
export const posts: LinkedInPost[]            = {json.dumps([...], indent=2)};
export const topicTrends: TopicTrend[]        = {json.dumps(topic_trends, indent=2)};
export const creatorStats: CreatorStat[]      = {json.dumps([...], indent=2)};
export const sentimentByTopic: SentimentByTopic[] = {json.dumps(sentiment_by_topic, indent=2)};
export const topKeywords: KeywordStat[]       = {json.dumps(top_keywords, indent=2)};
export const summary                          = {json.dumps(summary, indent=2)};
\"\"\"
with open("../src/data/posts_data.ts", "w", encoding="utf-8") as f:
    f.write(ts)
print("Done. posts_data.ts written.")"""
)

page_break()

# ══════════════════════════════════════════════════════════════════════════════
# SECTION B — FRONTEND
# ══════════════════════════════════════════════════════════════════════════════
add_sub("B.1  TypeScript Data Interfaces  (src/data/types.ts)")
add_code(
"""export interface LinkedInPost {
  id: number;              author: string;
  headline: string;        location: string;
  followers: number;       content: string;
  hashtags: string[];      reactions: number;
  comments: number;        views: number;
  media_type: string;
  sentiment: "positive" | "neutral" | "negative";
  sentiment_score: number; topics: string[];
  month: string;
}
export interface TopicTrend {
  topic: string;
  months: { month: string; count: number; avg_reactions: number }[];
  total_posts: number;     total_reactions: number;
  status: "rising" | "peaking" | "declining" | "stable";
}
export interface CreatorStat {
  author: string;   headline: string;  location: string;
  followers: number; post_count: number;
  total_reactions: number; total_comments: number;
  total_views: number;     avg_engagement: number;
  top_topics: string[];
}
export interface SentimentByTopic {
  topic: string;
  positive: number; neutral: number; negative: number; total: number;
}
export interface KeywordStat {
  word: string; count: number; avg_reactions: number;
}"""
)

add_sub("B.2  Analytics Helper Functions  (src/lib/analytics.ts)")
add_code(
"""import { posts, topicTrends, creatorStats,
         sentimentByTopic, topKeywords, summary } from "@/data/posts_data";
export { posts, topicTrends, creatorStats, sentimentByTopic, topKeywords, summary };

export function formatNum(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)     return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

export function getEngagementOverTime() {
  const map: Record<string, { month:string; posts:number;
                               reactions:number; comments:number }> = {};
  for (const p of posts) {
    if (!map[p.month]) map[p.month] = { month: p.month, posts:0, reactions:0, comments:0 };
    map[p.month].posts++;
    map[p.month].reactions += p.reactions;
    map[p.month].comments  += p.comments;
  }
  return Object.values(map).sort((a, b) => a.month.localeCompare(b.month));
}

export function getSentimentOverTime() {
  const map: Record<string, { positive:number; neutral:number; negative:number }> = {};
  for (const p of posts) {
    if (!map[p.month]) map[p.month] = { positive:0, neutral:0, negative:0 };
    map[p.month][p.sentiment]++;
  }
  return Object.entries(map)
    .sort(([a],[b]) => a.localeCompare(b))
    .map(([month, counts]) => ({ month, ...counts }));
}

export function getMediaTypeStats() {
  const map: Record<string, number> = {};
  for (const p of posts) { const t = p.media_type || "Unknown"; map[t] = (map[t]||0) + 1; }
  return Object.entries(map).map(([type, count]) => ({ type, count }))
               .sort((a, b) => b.count - a.count);
}

export function downloadCsv(filename: string, rows: Record<string, unknown>[]) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const escape  = (v: unknown) => {
    const s = String(v ?? "").replace(/"/g, '""');
    return /[,"\\n]/.test(s) ? `"${s}"` : s;
  };
  const csv = [headers.join(","),
    ...rows.map((r) => headers.map((h) => escape(r[h])).join(","))].join("\n");
  const a   = Object.assign(document.createElement("a"), {
    href: URL.createObjectURL(new Blob([csv], { type: "text/csv" })),
    download: filename,
  });
  document.body.appendChild(a); a.click();
  document.body.removeChild(a);
}"""
)

page_break()

add_sub("B.3  KPI Card Component  (src/components/dashboard/KPICard.tsx)")
add_code(
"""import { ReactNode } from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface KPICardProps {
  title: string; value: string;
  change: number; changeLabel: string; icon: ReactNode;
}

export function KPICard({ title, value, change, changeLabel, icon }: KPICardProps) {
  const isPositive = change > 0;
  const isNeutral  = change === 0;
  return (
    <div className="kpi-card animate-fade-in">
      <div className="flex items-start justify-between mb-3">
        <div className="p-2 rounded-lg bg-secondary">{icon}</div>
        <div className={`flex items-center gap-1 text-xs font-medium ${
          isPositive ? "text-status-rising" : isNeutral
            ? "text-muted-foreground" : "text-status-declining"}`}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> :
           isNeutral  ? <Minus      className="w-3 h-3" /> :
                        <TrendingDown className="w-3 h-3" />}
          {isPositive && "+"}{change}%
        </div>
      </div>
      <h3 className="text-2xl font-bold text-foreground">{value}</h3>
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="text-xs text-muted-foreground">{changeLabel}</p>
    </div>
  );
}"""
)

add_sub("B.4  Engagement Over Time Chart  (src/components/dashboard/TrendActivityChart.tsx)")
add_code(
"""import { LineChart, Line, XAxis, YAxis, CartesianGrid,
         Tooltip, ResponsiveContainer, Legend } from "recharts";
import { getEngagementOverTime } from "@/lib/analytics";

const data = getEngagementOverTime();

export function TrendActivityChart() {
  return (
    <div className="chart-container">
      <h3 className="section-header mb-1">Engagement Over Time</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Monthly post volume, reactions, and comments
      </p>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" axisLine={false} tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
            angle={-30} textAnchor="end" height={40} />
          <YAxis axisLine={false} tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
          <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
          <Legend />
          <Line type="monotone" dataKey="posts"
                stroke="hsl(var(--chart-primary))"   strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="reactions"
                stroke="hsl(var(--status-rising))"   strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="comments"
                stroke="hsl(var(--chart-secondary))" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}"""
)

add_sub("B.5  Overview Page  (src/pages/Overview.tsx)")
add_code(
"""import { useMemo } from "react";
import { MessageSquare, Heart, Eye, Users } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { KPICard } from "@/components/dashboard/KPICard";
import { TrendActivityChart } from "@/components/dashboard/TrendActivityChart";
import { RisingTopics } from "@/components/dashboard/RisingTopics";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
         BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { summary, getMediaTypeStats, formatNum } from "@/lib/analytics";

const SENTIMENT_COLORS = {
  positive: "hsl(var(--status-rising))",
  neutral:  "hsl(var(--muted-foreground))",
  negative: "hsl(var(--status-declining))",
};

export default function Overview() {
  const mediaStats = useMemo(() => getMediaTypeStats(), []);
  const { positive, neutral, negative } = summary.sentiment_distribution;
  const total = positive + neutral + negative || 1;

  const kpis = [
    { title: "Posts Analyzed",  value: summary.total_posts.toLocaleString(),
      change: 0, changeLabel: "LinkedIn posts in dataset",
      icon: <MessageSquare className="w-5 h-5 text-accent" /> },
    { title: "Total Reactions", value: formatNum(summary.total_reactions),
      change: 0, changeLabel: "likes & reactions",
      icon: <Heart className="w-5 h-5 text-accent" /> },
    { title: "Total Views",     value: formatNum(summary.total_views),
      change: 0, changeLabel: "combined post views",
      icon: <Eye className="w-5 h-5 text-accent" /> },
    { title: "Unique Creators", value: summary.unique_authors.toLocaleString(),
      change: 0, changeLabel: "distinct authors",
      icon: <Users className="w-5 h-5 text-accent" /> },
  ];

  const sentimentPie = [
    { name: "Positive", value: positive, color: SENTIMENT_COLORS.positive },
    { name: "Neutral",  value: neutral,  color: SENTIMENT_COLORS.neutral  },
    { name: "Negative", value: negative, color: SENTIMENT_COLORS.negative },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Overview</h1>
          <p className="text-muted-foreground">
            {summary.total_posts.toLocaleString()} posts · {summary.date_range.start}
            {" to "}{summary.date_range.end}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((k, i) => <KPICard key={i} {...k} />)}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2"><TrendActivityChart /></div>
          <div className="lg:col-span-1"><RisingTopics /></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="chart-container">
            <h3 className="section-header mb-1">Sentiment Distribution</h3>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={sentimentPie} dataKey="value" cx="50%" cy="50%"
                       innerRadius={50} outerRadius={85} paddingAngle={2}>
                    {sentimentPie.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Tooltip formatter={(v: number) =>
                    [`${v} (${Math.round((v/total)*100)}%)`]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-container">
            <h3 className="section-header mb-1">Content Type Breakdown</h3>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mediaStats.slice(0, 6)} margin={{ bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))"
                                 vertical={false} />
                  <XAxis dataKey="type" axisLine={false} tickLine={false}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                    angle={-30} textAnchor="end" interval={0} />
                  <YAxis axisLine={false} tickLine={false}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Tooltip formatter={(v: number) => [v, "posts"]} />
                  <Bar dataKey="count" fill="hsl(var(--chart-secondary))"
                       radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Avg reactions / post", value: summary.avg_reactions_per_post },
            { label: "Avg comments / post",  value: summary.avg_comments_per_post  },
            { label: "Trending topics",       value: summary.unique_topics          },
            { label: "Positive sentiment",
              value: `${Math.round((positive/total)*100)}%` },
          ].map((s) => (
            <div key={s.label}
                 className="bg-card rounded-lg border border-border p-4 text-center">
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}"""
)

page_break()

add_sub("B.6  Topic Trends Page  (src/pages/Trends.tsx)")
add_code(
"""import { useState, useMemo } from "react";
import { Search, X, TrendingUp, TrendingDown, Minus, Activity } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, CartesianGrid,
         Tooltip, ResponsiveContainer } from "recharts";
import { topicTrends, formatNum } from "@/lib/analytics";
import type { TopicTrend } from "@/data/types";

const STATUS_META = {
  rising:   { label:"Rising",    color:"hsl(var(--status-rising))",   icon: TrendingUp   },
  peaking:  { label:"Peaking",   color:"hsl(var(--chart-accent))",    icon: Activity     },
  declining:{ label:"Declining", color:"hsl(var(--status-declining))",icon: TrendingDown },
  stable:   { label:"Stable",    color:"hsl(var(--muted-foreground))",icon: Minus        },
};

export default function Trends() {
  const [search, setSearch]           = useState("");
  const [selected, setSelected]       = useState<TopicTrend | null>(null);
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = useMemo(() =>
    topicTrends.filter((t) =>
      t.topic.toLowerCase().includes(search.toLowerCase()) &&
      (statusFilter === "all" || t.status === statusFilter)
    ), [search, statusFilter]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Topic Trends</h1>

        {/* Status filter pills */}
        <div className="flex flex-wrap gap-2">
          {(["all","rising","peaking","declining","stable"] as const).map((key) => (
            <button key={key} onClick={() => setStatusFilter(key)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border
                transition-colors ${statusFilter === key
                  ? "bg-accent text-accent-foreground border-accent"
                  : "bg-card text-muted-foreground border-border"}`}>
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4
                             text-muted-foreground" />
          <Input placeholder="Search topics..." value={search}
                 onChange={(e) => setSearch(e.target.value)} className="pl-9 bg-card" />
        </div>

        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <table className="data-table">
            <thead>
              <tr><th>Topic</th><th>Status</th><th>Total Posts</th>
                  <th>Total Reactions</th><th>Avg Reactions</th><th>Trend</th></tr>
            </thead>
            <tbody>
              {filtered.map((t) => {
                const meta = STATUS_META[t.status];
                const Icon = meta.icon;
                const sparkCounts = t.months.map(m => m.count);
                const maxCount    = Math.max(...sparkCounts, 1);
                return (
                  <tr key={t.topic} className="cursor-pointer"
                      onClick={() => setSelected(t)}>
                    <td className="font-medium">#{t.topic}</td>
                    <td>
                      <span className="flex items-center gap-1.5 text-xs font-medium"
                            style={{ color: meta.color }}>
                        <Icon className="w-3.5 h-3.5" /> {meta.label}
                      </span>
                    </td>
                    <td>{t.total_posts}</td>
                    <td>{formatNum(t.total_reactions)}</td>
                    <td>{formatNum(Math.round(t.total_reactions / (t.total_posts||1)))}</td>
                    <td>
                      <svg width="60" height="20">
                        <polyline
                          points={sparkCounts.map((v, i) =>
                            `${(i/Math.max(sparkCounts.length-1,1))*60},${20-(v/maxCount)*18}`
                          ).join(" ")}
                          fill="none" stroke={meta.color} strokeWidth="1.5" />
                      </svg>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-in detail panel */}
      {selected && (
        <>
          <div className="fixed inset-0 bg-foreground/20 z-40"
               onClick={() => setSelected(null)} />
          <div className="fixed inset-y-0 right-0 w-[440px] bg-card border-l
                          border-border shadow-xl z-50 overflow-y-auto p-5">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-lg font-semibold">#{selected.topic}</h2>
              <Button variant="ghost" size="icon" onClick={() => setSelected(null)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={selected.months}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                    angle={-30} textAnchor="end" height={40} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="count"
                    stroke={STATUS_META[selected.status].color}
                    strokeWidth={2} dot={{ r: 3 }} name="Posts" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}"""
)

page_break()

add_sub("B.7  Sentiment Analysis Page  (src/pages/Sentiment.tsx)")
add_code(
"""import { useMemo } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
         BarChart, Bar, XAxis, YAxis, CartesianGrid,
         LineChart, Line, Legend } from "recharts";
import { summary, sentimentByTopic, getSentimentOverTime } from "@/lib/analytics";

const C = { positive:"hsl(var(--status-rising))",
            neutral: "hsl(var(--muted-foreground))",
            negative:"hsl(var(--status-declining))" };

export default function Sentiment() {
  const overtime = useMemo(() => getSentimentOverTime(), []);
  const { positive, neutral, negative } = summary.sentiment_distribution;
  const total = positive + neutral + negative || 1;
  const pie   = [
    { name:"Positive", value:positive, color:C.positive },
    { name:"Neutral",  value:neutral,  color:C.neutral  },
    { name:"Negative", value:negative, color:C.negative },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Sentiment Analysis</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Donut chart */}
          <div className="chart-container">
            <h3 className="section-header mb-4">Overall Distribution</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pie} cx="50%" cy="50%"
                     innerRadius={60} outerRadius={95}
                     paddingAngle={2} dataKey="value">
                  {pie.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={(v: number) =>
                  [`${v} posts (${Math.round((v/total)*100)}%)`]} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Sentiment over time */}
          <div className="chart-container">
            <h3 className="section-header mb-4">Sentiment Over Time</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={overtime}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month"
                  tick={{ fill:"hsl(var(--muted-foreground))", fontSize:10 }}
                  angle={-30} textAnchor="end" height={40} />
                <YAxis tick={{ fill:"hsl(var(--muted-foreground))", fontSize:11 }} />
                <Tooltip /><Legend />
                <Line type="monotone" dataKey="positive"
                      stroke={C.positive} strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="neutral"
                      stroke={C.neutral}  strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="negative"
                      stroke={C.negative} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stacked bar by topic */}
        <div className="chart-container">
          <h3 className="section-header mb-1">Sentiment by Topic</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={sentimentByTopic.slice(0, 12)} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))"
                             horizontal={false} />
              <XAxis type="number" axisLine={false} tickLine={false}
                tick={{ fill:"hsl(var(--muted-foreground))", fontSize:11 }} />
              <YAxis type="category" dataKey="topic" width={110} axisLine={false}
                tickLine={false}
                tick={{ fill:"hsl(var(--muted-foreground))", fontSize:11 }}
                tickFormatter={(v) => `#${v}`} />
              <Tooltip formatter={(v: number) => [`${v} posts`]} />
              <Bar dataKey="positive" stackId="a" fill={C.positive} />
              <Bar dataKey="neutral"  stackId="a" fill={C.neutral}  />
              <Bar dataKey="negative" stackId="a" fill={C.negative}
                   radius={[0,4,4,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
}"""
)

add_sub("B.8  Application Router  (src/App.tsx)")
add_code(
"""import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import Overview  from "./pages/Overview";
import Trends    from "./pages/Trends";
import Keywords  from "./pages/Keywords";
import Companies from "./pages/Companies";
import Creators  from "./pages/Creators";
import Sentiment from "./pages/Sentiment";
import Reports   from "./pages/Reports";
import NotFound  from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/"          element={<Overview  />} />
          <Route path="/trends"    element={<Trends    />} />
          <Route path="/keywords"  element={<Keywords  />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/creators"  element={<Creators  />} />
          <Route path="/sentiment" element={<Sentiment />} />
          <Route path="/reports"   element={<Reports   />} />
          <Route path="*"          element={<NotFound  />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;"""
)

# ── Save ──────────────────────────────────────────────────────────────────────
out = r"C:\Users\sreen\Downloads\LinkedIn_Code_Appendix.docx"
doc.save(out)
print(f"Saved: {out}")
