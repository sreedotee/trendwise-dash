import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { FileText, Download, ArrowRight, Heart, Hash, Users, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { posts, topicTrends, creatorStats, topKeywords, summary, downloadCsv } from "@/lib/analytics";

function exportPosts() {
  downloadCsv("linkedin_posts_sentiment.csv", posts.map((p) => ({
    id: p.id,
    author: p.author,
    headline: p.headline,
    location: p.location,
    followers: p.followers,
    content: p.content.slice(0, 300),
    reactions: p.reactions,
    comments: p.comments,
    views: p.views,
    sentiment: p.sentiment,
    sentiment_score: p.sentiment_score,
    topics: p.topics.join(";"),
    month: p.month,
  })));
}

function exportTopics() {
  downloadCsv("topic_trends.csv", topicTrends.map((t) => ({
    topic: t.topic,
    status: t.status,
    total_posts: t.total_posts,
    total_reactions: t.total_reactions,
    avg_reactions: t.total_posts > 0 ? Math.round(t.total_reactions / t.total_posts) : 0,
  })));
}

function exportCreators() {
  downloadCsv("creator_stats.csv", creatorStats.map((c) => ({
    author: c.author,
    headline: c.headline,
    location: c.location,
    followers: c.followers,
    post_count: c.post_count,
    total_reactions: c.total_reactions,
    total_comments: c.total_comments,
    total_views: c.total_views,
    avg_engagement: c.avg_engagement,
    top_topics: (c.top_topics || []).join(";"),
  })));
}

function exportKeywords() {
  downloadCsv("keywords.csv", topKeywords.map((k) => ({
    keyword: k.word,
    post_count: k.count,
    avg_reactions: k.avg_reactions,
  })));
}

const reports = [
  {
    id: "1",
    title: "Posts & Sentiment Dataset",
    description: `All ${summary.total_posts} posts with VADER sentiment scores, topics, and engagement metrics`,
    type: "posts" as const,
    rows: summary.total_posts,
    onDownload: exportPosts,
  },
  {
    id: "2",
    title: "Topic Trend Analysis",
    description: `${topicTrends.length} topics with trend status (rising/peaking/declining/stable), post counts, and reaction totals`,
    type: "topics" as const,
    rows: topicTrends.length,
    onDownload: exportTopics,
  },
  {
    id: "3",
    title: "Creator Engagement Stats",
    description: `${creatorStats.length} authors ranked by total reactions — includes post count, avg engagement, and top topics`,
    type: "creators" as const,
    rows: creatorStats.length,
    onDownload: exportCreators,
  },
  {
    id: "4",
    title: "Keyword Frequency",
    description: `${topKeywords.length} keywords extracted via NLP with post frequency and average reactions`,
    type: "keywords" as const,
    rows: topKeywords.length,
    onDownload: exportKeywords,
  },
];

const reportMeta = {
  posts:    { label: "Posts",    color: "bg-accent/10 text-accent",                   icon: MessageSquare },
  topics:   { label: "Topics",   color: "bg-chart-secondary/10 text-chart-secondary", icon: Hash },
  creators: { label: "Creators", color: "bg-status-rising/10 text-status-rising",     icon: Users },
  keywords: { label: "Keywords", color: "bg-chart-accent/10 text-chart-accent",       icon: Heart },
};

export default function Reports() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Reports</h1>
            <p className="text-muted-foreground">
              Download CSV exports of each analysis — derived from the LinkedIn posts dataset
            </p>
          </div>
          <Button className="gap-2 bg-primary hover:bg-primary/90" onClick={exportPosts}>
            <FileText className="w-4 h-4" />
            Export Posts CSV
          </Button>
        </div>

        {/* Quick exports */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {reports.map((r, i) => {
            const meta = reportMeta[r.type];
            const Icon = meta.icon;
            return (
              <div
                key={i}
                className="bg-card rounded-lg border border-border p-5 hover:shadow-md transition-shadow cursor-pointer animate-fade-in"
                style={{ animationDelay: `${i * 50}ms` }}
                onClick={r.onDownload}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2 rounded-lg ${meta.color.split(" ").find(c => c.startsWith("bg-"))}`}>
                    <Icon className={`w-5 h-5 ${meta.color.split(" ").find(c => c.startsWith("text-"))}`} />
                  </div>
                  <h3 className="font-medium text-foreground text-sm">{meta.label} CSV</h3>
                </div>
                <p className="text-xs text-muted-foreground mb-3">{r.rows} rows</p>
                <div className="flex items-center text-sm text-accent font-medium">
                  Download <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Full list */}
        <div className="bg-card rounded-lg border border-border">
          <div className="p-5 border-b border-border">
            <h2 className="section-header mb-0">All Reports</h2>
          </div>
          <div className="divide-y divide-border">
            {reports.map((report, index) => {
              const meta = reportMeta[report.type];
              const Icon = meta.icon;
              return (
                <div
                  key={report.id}
                  className="p-5 flex items-center justify-between hover:bg-secondary/30 transition-colors animate-fade-in"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-secondary">
                      <Icon className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-foreground">{report.title}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${meta.color}`}>
                          {meta.label}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{report.description}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{report.rows} rows</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2 flex-shrink-0" onClick={report.onDownload}>
                    <Download className="w-4 h-4" />
                    Download CSV
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
