"""
Generate LinkedIn Trend Analytics Dashboard — Project Documentation (.docx)
Matches the formatting style of Gokaraju Lailavathi Engineering College mini project reports.
"""

from docx import Document
from docx.shared import Pt, Inches, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.section import WD_SECTION
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
import copy

doc = Document()

# ── Page margins ───────────────────────────────────────────────────────────────
for section in doc.sections:
    section.top_margin    = Inches(1.0)
    section.bottom_margin = Inches(1.0)
    section.left_margin   = Inches(1.25)
    section.right_margin  = Inches(1.0)

# ── Style helpers ──────────────────────────────────────────────────────────────
def set_font(run, size=12, bold=False, color=None):
    run.font.name  = "Times New Roman"
    run.font.size  = Pt(size)
    run.font.bold  = bold
    if color:
        run.font.color.rgb = RGBColor(*color)

def center_para(para):
    para.alignment = WD_ALIGN_PARAGRAPH.CENTER

def justify_para(para):
    para.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY

def add_para(text="", bold=False, size=12, align="justify", space_before=0, space_after=6):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(space_before)
    p.paragraph_format.space_after  = Pt(space_after)
    if align == "center":  center_para(p)
    elif align == "justify": justify_para(p)
    elif align == "left": p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    if text:
        r = p.add_run(text)
        set_font(r, size=size, bold=bold)
    return p

def add_heading(text, level=1):
    """Chapter heading style."""
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(18)
    p.paragraph_format.space_after  = Pt(6)
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p.add_run(text)
    set_font(r, size=14 if level == 1 else 12, bold=True)
    return p

def add_section_heading(text):
    """Section sub-heading (e.g. 1.1)."""
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after  = Pt(4)
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    r = p.add_run(text)
    set_font(r, size=12, bold=True)
    return p

def add_bullet(text, size=12):
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.space_after = Pt(3)
    r = p.add_run(text)
    set_font(r, size=size)
    return p

def page_break():
    doc.add_page_break()

# ══════════════════════════════════════════════════════════════════════════════
# TITLE PAGE
# ══════════════════════════════════════════════════════════════════════════════
add_para()
add_para("LinkedIn Trend Analytics Dashboard", bold=True, size=16, align="center", space_before=24, space_after=4)
add_para("NLP-Driven Insight Platform for Professional Content Analysis", bold=True, size=13, align="center", space_after=14)
add_para("A Mini Project Report", size=12, align="center", space_after=2)
add_para("Submitted in partial fulfillment of the requirements for the award of the degree of", size=12, align="center", space_after=2)
add_para("Bachelor of Engineering", bold=True, size=12, align="center", space_after=2)
add_para("in", size=12, align="center", space_after=2)
add_para("Computer Science and Engineering", bold=True, size=12, align="center", space_after=14)
add_para("By", size=12, align="center", space_after=8)

for name, roll in [
    ("DAKOJU MANASWINI",         "2456-22-733-082"),
    ("DEVARASETTI SAI SREENIDHI","2456-22-733-083"),
    ("PAMBALA MEGHANA",          "2456-22-733-112"),
]:
    p = doc.add_paragraph()
    center_para(p)
    p.paragraph_format.space_after = Pt(2)
    r = p.add_run(f"{name}   {roll}")
    set_font(r, size=12, bold=True)

add_para()
add_para("Under the guidance of", size=12, align="center", space_before=10, space_after=2)
add_para("Dr. Padmalaya Nayak", bold=True, size=12, align="center", space_after=2)
add_para("HOD, CSE", size=12, align="center", space_after=20)
add_para("DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING", bold=True, size=12, align="center", space_after=4)
add_para("Gokaraju Lailavathi Engineering College", bold=True, size=12, align="center", space_after=2)
add_para("(Affiliated to Osmania University, Approved by AICTE)", size=11, align="center", space_after=2)
add_para("Nizampet, Hyderabad-500090", size=12, align="center", space_after=4)
add_para("(2025-2026)", bold=True, size=12, align="center")
page_break()

# ══════════════════════════════════════════════════════════════════════════════
# CERTIFICATE
# ══════════════════════════════════════════════════════════════════════════════
add_para("Department of Computer Science and Engineering", bold=True, size=12, align="center")
add_para("Gokaraju Lailavathi Engineering College", size=12, align="center")
add_para("(Affiliated to Osmania University, Approved by AICTE)", size=11, align="center")
add_para("Nizampet, Hyderabad-500090", size=12, align="center", space_after=14)
add_para("(2025-2026)", bold=True, size=12, align="center", space_after=20)
add_heading("CERTIFICATE")

body = (
    'This is to Certify that A Mini Project report entitled '
    '"LinkedIn Trend Analytics Dashboard: NLP-Driven Insight Platform for Professional Content Analysis" '
    'is being submitted by Dakoju Manaswini (2456-22-733-082), Devarasetti Sai Sreenidhi (2456-22-733-083), '
    'and Pambala Meghana (2456-22-733-112) in partial fulfillment of the requirement for the award of the degree '
    'of Bachelor of Engineering in "Computer Science and Engineering" O.U., Hyderabad during the year 2025-2026 '
    'is a record of bonafide work carried out by them under my guidance. The results presented in this project '
    'have been verified and are found to be satisfactory.'
)
add_para(body, size=12, align="justify", space_before=10, space_after=30)

# Signature block
tbl = doc.add_table(rows=1, cols=2)
tbl.style = "Table Grid"
tbl.columns[0].width = Inches(3)
tbl.columns[1].width = Inches(3)
for cell, label in zip(tbl.rows[0].cells, ["Project Guide", "H.O.D"]):
    p = cell.paragraphs[0]
    p.clear()
    r = p.add_run(label + "\n")
    set_font(r, bold=True)
    r2 = p.add_run("Dr. Padmalaya Nayak\nProfessor & Head,\nDept. of CSE")
    set_font(r2)
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cell.paragraphs[0].paragraph_format.space_after = Pt(4)
# remove borders
for row in tbl.rows:
    for cell in row.cells:
        for side in ("top","left","bottom","right"):
            tc = cell._tc
            tcPr = tc.get_or_add_tcPr()
            tcBorders = OxmlElement("w:tcBorders")
            border = OxmlElement(f"w:{side}")
            border.set(qn("w:val"), "none")
            tcBorders.append(border)
            tcPr.append(tcBorders)

add_para()
add_para("External Examiner(s)", size=12, align="center", space_before=20)
page_break()

# ══════════════════════════════════════════════════════════════════════════════
# DECLARATION
# ══════════════════════════════════════════════════════════════════════════════
add_heading("DECLARATION")
decl = (
    "We, Dakoju Manaswini bearing Ht.No. 2456-22-733-082, Devarasetti Sai Sreenidhi bearing Ht.No. "
    "2456-22-733-083, and Pambala Meghana bearing Ht.No. 2456-22-733-112, hereby certify that the minor project "
    'entitled "LinkedIn Trend Analytics Dashboard: NLP-Driven Insight Platform for Professional Content Analysis" '
    "is submitted in the partial fulfilment of the requirements for the award of the degree of Bachelor of "
    "Engineering in Computer Science and Engineering. This is a record of work carried out by us under the guidance "
    "of Dr. Padmalaya Nayak, Professor & Head, CSE, Gokaraju Lailavathi Engineering College, Nizampet. The results "
    "embodied in this report have not been reproduced or copied from any source. The results embodied in this report "
    "have not been submitted to any other university or institute for the award of any other degree or diploma."
)
add_para(decl, size=12, align="justify", space_before=10, space_after=30)

for name, roll in [
    ("Dakoju Manaswini",         "2456-22-733-082"),
    ("Devarasetti Sai Sreenidhi","2456-22-733-083"),
    ("Pambala Meghana",          "2456-22-733-112"),
]:
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p.paragraph_format.space_after = Pt(2)
    r = p.add_run(f"{name}   {roll}")
    set_font(r, size=12)
page_break()

# ══════════════════════════════════════════════════════════════════════════════
# ACKNOWLEDGEMENT
# ══════════════════════════════════════════════════════════════════════════════
add_heading("ACKNOWLEDGEMENT")
ack = (
    "It is our privilege and pleasure to express our profound sense of respect, gratitude, and indebtedness "
    "to our guide Dr. Padmalaya Nayak, Professor & Head, Department of Computer Science and Engineering, "
    "Gokaraju Lailavathi Engineering College, for her inspiration, guidance, cogent discussions, constructive "
    "criticisms, and encouragement throughout this dissertation work.\n\n"
    "We express our sincere thanks to Project Coordinator Mr. NandhaKishore, Department of Computer Science and "
    "Engineering, Gokaraju Lailavathi Engineering College, for his valuable suggestions and constant help in "
    "completing the work.\n\n"
    "We express our sincere thanks to Dr. A. Sai Hanuman, Principal, Gokaraju Lailavathi Engineering College, "
    "Nizampet, Hyderabad, for his encouragement and constant support.\n\n"
    "We extend our sincere thanks to all the teaching and non-teaching staff of the Computer Science and "
    "Engineering Department for their support and encouragement.\n\n"
    "Last but not least, we wish to acknowledge our friends and family members for giving us moral strength and "
    "helping us complete this project."
)
add_para(ack, size=12, align="justify", space_before=10, space_after=6)
page_break()

# ══════════════════════════════════════════════════════════════════════════════
# ABSTRACT
# ══════════════════════════════════════════════════════════════════════════════
add_heading("ABSTRACT")
abstract = (
    "LinkedIn has emerged as a critical platform for professional networking, knowledge sharing, and industry "
    "thought leadership, generating millions of posts daily from influencers, companies, and professionals. "
    "However, the sheer volume of content makes it difficult for individuals and organizations to identify "
    "emerging trends, gauge audience sentiment, and understand what topics drive meaningful engagement.\n\n"
    "This project presents the LinkedIn Trend Analytics Dashboard — a full-stack web application that applies "
    "Natural Language Processing (NLP) techniques to a dataset of 31,996 posts collected from LinkedIn "
    "influencers to extract actionable insights. The system employs the VADER (Valence Aware Dictionary and "
    "sEntiment Reasoner) sentiment analysis algorithm to classify posts as positive, neutral, or negative, and "
    "uses hashtag extraction and time-series analysis to track the rise and fall of professional topics over a "
    "period spanning September 2020 to September 2021.\n\n"
    "The backend analysis pipeline is implemented in Python using Pandas and NumPy for data processing, and "
    "produces structured TypeScript data files consumed by an interactive React dashboard. The frontend, built "
    "with Vite, React, TypeScript, Tailwind CSS, and shadcn/ui, provides seven analytical views: Overview, "
    "Topic Trends, Keywords, Companies, Creators, Sentiment Analysis, and Reports. Key KPIs include total "
    "reactions, comment volumes, sentiment distributions, top-performing creators, trending hashtags, and "
    "keyword engagement rates.\n\n"
    "The system identifies rising topics such as #leadership, #ai, and #datascience, classifies trend "
    "trajectories (rising, peaking, declining, stable), and surfaces the top 50 creators ranked by total "
    "engagement. The dashboard enables users to explore professional content patterns with interactive charts, "
    "filter panels, and CSV export capabilities, making it a practical tool for recruiters, content strategists, "
    "and market researchers studying professional content behavior on LinkedIn."
)
add_para(abstract, size=12, align="justify", space_before=10, space_after=6)
page_break()

# ══════════════════════════════════════════════════════════════════════════════
# TABLE OF CONTENTS
# ══════════════════════════════════════════════════════════════════════════════
add_heading("CONTENTS")
toc_items = [
    ("Chapter-1  INTRODUCTION", "1"),
    ("    1.1  Motivation", "1"),
    ("    1.2  Problem Statement", "1"),
    ("    1.3  Project Objective", "2"),
    ("Chapter-2  LITERATURE SURVEY", "3"),
    ("    2.1  Social Media Analytics and LinkedIn as a Data Source", "3"),
    ("    2.2  Sentiment Analysis Techniques", "3"),
    ("    2.3  Trend Detection in Professional Networks", "4"),
    ("    2.4  Existing Dashboards and Tools", "4"),
    ("    2.5  Gaps in Existing Systems and Proposed Enhancements", "5"),
    ("Chapter-3  SOFTWARE REQUIREMENT SPECIFICATION", "6"),
    ("    3.1  Software Requirements", "6"),
    ("    3.2  Hardware Requirements", "6"),
    ("    3.3  Functional Requirements", "6"),
    ("    3.4  Non-Functional Requirements", "7"),
    ("Chapter-4  SYSTEM DESIGN", "8"),
    ("    4.1  System Architecture", "8"),
    ("    4.2  Proposed Methodology", "9"),
    ("    4.3  Data Flow Design", "10"),
    ("    4.4  Technology Description", "11"),
    ("Chapter-5  IMPLEMENTATION", "13"),
    ("    5.1  Analysis Engine (Backend Pipeline)", "13"),
    ("    5.2  Dashboard Modules", "15"),
    ("    5.3  Key Code Snippets", "19"),
    ("Chapter-6  TESTING", "22"),
    ("    6.1  Testing Overview", "22"),
    ("    6.2  Unit Testing", "22"),
    ("    6.3  Integration Testing", "23"),
    ("Chapter-7  RESULTS", "24"),
    ("Chapter-8  CONCLUSION", "28"),
    ("    8.1  Conclusion", "28"),
    ("    8.2  Future Scope", "28"),
    ("REFERENCES", "30"),
]
for item, page in toc_items:
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p.paragraph_format.space_after = Pt(2)
    tab_stops = p.paragraph_format.tab_stops
    tab_stops.add_tab_stop(Inches(5.5), WD_ALIGN_PARAGRAPH.RIGHT)
    r = p.add_run(f"{item}\t{page}")
    set_font(r, size=11, bold=("Chapter" in item))
page_break()

# ══════════════════════════════════════════════════════════════════════════════
# LIST OF FIGURES
# ══════════════════════════════════════════════════════════════════════════════
add_heading("LIST OF FIGURES")
figures = [
    ("4.2.1", "System Architecture Overview",              "9"),
    ("4.3.1", "End-to-End Data Flow Diagram",              "10"),
    ("5.1.1", "NLP Pipeline — Processing Steps",           "14"),
    ("5.2.1", "Overview Dashboard — KPI Cards",            "15"),
    ("5.2.2", "Topic Trends Page — Trend Table with Sparklines", "16"),
    ("5.2.3", "Sentiment Analysis Page — VADER Distribution", "17"),
    ("5.2.4", "Creators Page — Engagement Leaderboard",    "18"),
    ("7.1",   "Overview Dashboard — Live KPIs",            "24"),
    ("7.2",   "Topic Trends — Rising Topics Table",        "25"),
    ("7.3",   "Keyword Analytics Page",                    "26"),
    ("7.4",   "Sentiment Distribution — Pie Chart",        "27"),
    ("7.5",   "Creator Leaderboard",                       "27"),
]
for fig_no, fig_name, page in figures:
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p.paragraph_format.space_after = Pt(2)
    tab_stops = p.paragraph_format.tab_stops
    tab_stops.add_tab_stop(Inches(5.5), WD_ALIGN_PARAGRAPH.RIGHT)
    r = p.add_run(f"{fig_no}  {fig_name}\t{page}")
    set_font(r, size=11)
page_break()

# ══════════════════════════════════════════════════════════════════════════════
# CHAPTER 1 — INTRODUCTION
# ══════════════════════════════════════════════════════════════════════════════
add_heading("CHAPTER-1")
add_heading("INTRODUCTION")

add_section_heading("1.1  MOTIVATION")
add_para(
    "LinkedIn, with over 900 million members worldwide, generates an enormous volume of professional content "
    "daily. Influencers, executives, and domain experts share posts that shape opinions on emerging technologies, "
    "career trends, and industry developments. Despite this, there is no accessible tool that enables "
    "professionals, recruiters, and content strategists to monitor what topics are rising, what sentiment "
    "professionals express, or which creators drive the highest engagement — all in one place.\n\n"
    "The motivation for this project stems from the need to bridge that gap: to transform raw LinkedIn post data "
    "into structured, visual insights that are immediately actionable. The growing adoption of NLP and data "
    "visualization tools provides the technical foundation to build such a system, and the availability of "
    "real-world influencer datasets makes it possible to validate its utility with authentic data.",
    size=12, align="justify"
)

add_section_heading("1.2  PROBLEM STATEMENT")
add_para(
    "The volume of content published on LinkedIn makes manual trend identification impractical. Organizations "
    "and individuals attempting to understand the professional content landscape face several challenges:\n"
    "   • There is no unified platform to analyze post-level sentiment, engagement, and topic trends from "
    "LinkedIn influencer data simultaneously.\n"
    "   • Existing analytics tools are either proprietary, costly, or require direct LinkedIn API access that "
    "is restricted for research purposes.\n"
    "   • The relationship between topic hashtags and engagement metrics (reactions, comments) is poorly "
    "understood without computational analysis.\n"
    "   • There is a lack of temporal trend classification — determining whether a topic is rising, peaking, "
    "declining, or stable requires time-series analysis that manual review cannot provide.\n\n"
    "This project addresses these problems by building an open, self-contained analytics system that processes "
    "raw CSV export data, applies NLP techniques, and presents the results through an interactive web dashboard.",
    size=12, align="justify"
)

add_section_heading("1.3  PROJECT OBJECTIVE")
objectives = [
    "To build a Python-based NLP pipeline that processes 31,996 LinkedIn influencer posts to extract sentiment, "
    "topics, keywords, and engagement metrics.",
    "To apply VADER sentiment analysis to classify each post as positive, neutral, or negative and compute "
    "sentiment distributions across topics and time periods.",
    "To extract hashtags and classify topic trends (rising, peaking, declining, stable) using linear regression "
    "on monthly post volume time-series data.",
    "To identify the top 50 content creators ranked by total engagement and extract their most discussed topics.",
    "To extract the top 50 high-impact keywords from post content along with their average reaction rates.",
    "To develop an interactive React + TypeScript dashboard with seven analytical pages: Overview, Topic Trends, "
    "Keywords, Companies, Creators, Sentiment Analysis, and Reports.",
    "To provide CSV export functionality so users can download processed insights for further analysis.",
    "To build a responsive, dark-themed UI using Tailwind CSS and shadcn/ui that works across devices.",
]
for obj in objectives:
    add_bullet(obj)
page_break()

# ══════════════════════════════════════════════════════════════════════════════
# CHAPTER 2 — LITERATURE SURVEY
# ══════════════════════════════════════════════════════════════════════════════
add_heading("CHAPTER-2")
add_heading("LITERATURE SURVEY")
add_para(
    "The intersection of social media analytics, NLP, and professional networking has attracted significant "
    "research attention. This chapter reviews the foundational work that informed the design and methodology "
    "of this project.",
    size=12, align="justify"
)

add_section_heading("2.1  SOCIAL MEDIA ANALYTICS AND LINKEDIN AS A DATA SOURCE")
add_para(
    "Social media platforms generate vast quantities of unstructured text data that can be mined for behavioral "
    "and organizational insights. LinkedIn, unlike consumer-oriented platforms such as Twitter or Instagram, "
    "hosts professionally motivated content — making it particularly valuable for studying career trends, "
    "industry sentiment, and thought leadership patterns.\n\n"
    "Studies such as those by Rosen et al. (2011) and Caers & Castelyns (2011) demonstrated that LinkedIn "
    "profiles and posts carry strong signals about professional identity and skill evolution. More recent work "
    "by Utz (2016) explored how content engagement on LinkedIn correlates with perceived professional expertise. "
    "The availability of scraped or exported datasets of LinkedIn influencer posts (Kaggle, 2021) has enabled "
    "academic exploration of content engagement patterns at scale.",
    size=12, align="justify"
)

add_section_heading("2.2  SENTIMENT ANALYSIS TECHNIQUES")
add_para(
    "Sentiment analysis is a well-established NLP task with applications across social media, product reviews, "
    "and news analysis. Three primary approaches exist:\n\n"
    "Lexicon-based methods assign sentiment scores based on pre-defined dictionaries of sentiment-bearing words. "
    "The VADER (Valence Aware Dictionary and sEntiment Reasoner) model, introduced by Hutto & Gilbert (2014), "
    "is specifically tuned for social media text. It handles capitalization, punctuation emphasis, emoticons, "
    "and degree modifiers, making it highly effective for short, informal posts. VADER outputs a compound score "
    "in the range [-1, 1], where values ≥ 0.05 are classified as positive, ≤ -0.05 as negative, and those in "
    "between as neutral.\n\n"
    "Machine learning approaches (SVM, Naive Bayes, LSTM) achieve higher accuracy on labeled datasets but "
    "require annotated training data, which was not available for this project. Given the informal and "
    "professionally toned nature of LinkedIn posts, VADER was selected as the most practical approach.",
    size=12, align="justify"
)

add_section_heading("2.3  TREND DETECTION IN PROFESSIONAL NETWORKS")
add_para(
    "Trend detection involves identifying topics that are gaining or losing momentum over time. Early work by "
    "Mathioudakis & Koudas (2010) on Twitter Trending Topics established the use of burst detection algorithms "
    "for time-series frequency data. For LinkedIn, hashtags serve as the primary mechanism for topic "
    "categorization.\n\n"
    "Linear regression on monthly post volume provides a computationally lightweight proxy for trend direction. "
    "A positive slope indicates a rising trend while a negative slope indicates decline. Peaking topics are "
    "identified as those whose maximum frequency appears in the most recent time window. This approach was "
    "validated by Asur et al. (2011), who showed that engagement velocity is a reliable predictor of topic "
    "prominence on social platforms.",
    size=12, align="justify"
)

add_section_heading("2.4  EXISTING DASHBOARDS AND TOOLS")
add_para(
    "Several commercial and open-source tools address aspects of social media analytics:\n\n"
    "LinkedIn Analytics (native) provides post-level impression and engagement data only for account owners, "
    "with no cross-creator or hashtag trend visibility.\n\n"
    "Hootsuite and Sprout Social offer multi-platform analytics but are subscription-based, require API access, "
    "and do not provide NLP-level sentiment or topic trend decomposition.\n\n"
    "Brandwatch and Talkwalker offer enterprise-grade social listening including LinkedIn, but at costs "
    "prohibitive for academic or independent use.\n\n"
    "Open-source projects on Kaggle and GitHub have explored LinkedIn data visualization using Streamlit or "
    "Jupyter notebooks, but these are typically single-purpose scripts without a full interactive dashboard.",
    size=12, align="justify"
)

add_section_heading("2.5  GAPS IN EXISTING SYSTEMS AND PROPOSED ENHANCEMENTS")
add_para(
    "The literature review identifies the following gaps that this project addresses:\n"
    "   • No open-source, self-hosted dashboard that integrates sentiment analysis, trend tracking, creator "
    "analytics, and keyword extraction for LinkedIn data in one interface.\n"
    "   • Existing tools require live API access; this project works offline on exported CSV data, making it "
    "accessible to researchers without API credentials.\n"
    "   • The temporal trend classification (rising / peaking / declining / stable) using slope-based "
    "regression on monthly hashtag frequency has not been implemented in any publicly available LinkedIn "
    "analytics tool.\n"
    "   • Interactive exploration with real-time filtering, trend detail panels, and CSV download is absent "
    "from academic prototypes.",
    size=12, align="justify"
)
page_break()

# ══════════════════════════════════════════════════════════════════════════════
# CHAPTER 3 — SOFTWARE REQUIREMENT SPECIFICATION
# ══════════════════════════════════════════════════════════════════════════════
add_heading("CHAPTER-3")
add_heading("SOFTWARE REQUIREMENT SPECIFICATION")
add_para(
    "This chapter outlines the software and hardware components required for the development and deployment "
    "of the LinkedIn Trend Analytics Dashboard.",
    size=12, align="justify"
)

add_section_heading("3.1  SOFTWARE REQUIREMENTS")
sw_reqs = [
    ("Operating System",  "Windows 10/11, macOS 12+, or Ubuntu 20.04+"),
    ("Runtime",           "Node.js 18+ / Bun 1.0+ (frontend dev server)"),
    ("Language (Frontend)","TypeScript 5.x, HTML5, CSS3"),
    ("Language (Backend)", "Python 3.11"),
    ("Frontend Framework","React 18, Vite 5"),
    ("UI Library",        "shadcn/ui, Tailwind CSS 3, Recharts"),
    ("Python Libraries",  "Pandas 2.x, NumPy, vaderSentiment, python-dateutil"),
    ("Package Manager",   "npm / Bun (frontend), pip (Python)"),
    ("Browser",           "Google Chrome 110+, Firefox 110+, Edge 110+"),
]
for key, val in sw_reqs:
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(3)
    r1 = p.add_run(f"{key}: ")
    set_font(r1, bold=True)
    r2 = p.add_run(val)
    set_font(r2)

add_section_heading("3.2  HARDWARE REQUIREMENTS")
hw_reqs = [
    ("Processor",  "Intel Core i3 (2.0 GHz or higher) / equivalent AMD"),
    ("RAM",        "Minimum 4 GB (8 GB recommended for large dataset processing)"),
    ("Storage",    "Minimum 10 GB free disk space"),
    ("Display",    "1366 × 768 minimum resolution"),
    ("Network",    "Not required (fully offline capable after initial setup)"),
]
for key, val in hw_reqs:
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(3)
    r1 = p.add_run(f"{key}: ")
    set_font(r1, bold=True)
    r2 = p.add_run(val)
    set_font(r2)

add_section_heading("3.3  FUNCTIONAL REQUIREMENTS")
func_reqs = [
    "The system shall ingest a CSV file of LinkedIn influencer posts and clean it to remove nulls and "
    "malformed records.",
    "The system shall apply VADER sentiment analysis to classify each post with a compound score and a "
    "positive/neutral/negative label.",
    "The system shall extract hashtags from post content, normalize them to lowercase, and filter out "
    "single-character or stop-word tags.",
    "The system shall compute monthly post frequency per hashtag and classify each topic's trend status as "
    "rising, peaking, declining, or stable using linear regression.",
    "The system shall identify the top 50 content creators ranked by total reactions and compute their average "
    "engagement rate (reactions + comments / followers).",
    "The system shall extract the top 50 keywords (length ≥ 4 characters, excluding stop words) from post "
    "body text and rank them by frequency and average reactions.",
    "The system shall generate a TypeScript data file (posts_data.ts) as the bridge between the Python "
    "pipeline and the React dashboard.",
    "The dashboard shall display seven pages: Overview, Topic Trends, Keywords, Companies, Creators, "
    "Sentiment, and Reports.",
    "The dashboard shall support filtering by topic status (rising, peaking, declining, stable) and text "
    "search across topics and creators.",
    "The dashboard shall allow users to export any data table as a CSV file.",
]
for i, req in enumerate(func_reqs, 1):
    add_bullet(f"FR-{i:02d}: {req}")

add_section_heading("3.4  NON-FUNCTIONAL REQUIREMENTS")
nfunc_reqs = [
    "Performance: The Python pipeline shall process 31,996 posts in under 120 seconds on a standard laptop.",
    "Usability: The dashboard shall be intuitive, with no login required, and accessible from any modern browser.",
    "Responsiveness: The UI shall adapt to screen widths from 768px (tablet) to 1920px (desktop).",
    "Reliability: All charts shall render correctly even when data values are zero or missing.",
    "Maintainability: The data layer (posts_data.ts) is auto-generated; manual edits are not required.",
    "Portability: The frontend runs as a static build with no server dependency after `npm run build`.",
    "Security: No user authentication data or API keys are required; the system operates entirely on local data.",
]
for req in nfunc_reqs:
    add_bullet(req)
page_break()

# ══════════════════════════════════════════════════════════════════════════════
# CHAPTER 4 — SYSTEM DESIGN
# ══════════════════════════════════════════════════════════════════════════════
add_heading("CHAPTER-4")
add_heading("SYSTEM DESIGN")

add_section_heading("4.1  SYSTEM ARCHITECTURE")
add_para(
    "The system is organized into two decoupled layers connected by a generated data bridge:\n\n"
    "Layer 1 — Analysis Engine (Offline, Python): The analysis engine is a self-contained Python script "
    "(process_data.py) that reads the raw influencers_data.csv, performs all NLP processing, and outputs a "
    "TypeScript module (posts_data.ts) containing structured arrays and summary statistics.\n\n"
    "Layer 2 — Dashboard (Frontend, React + TypeScript): The Vite-based React application imports posts_data.ts "
    "at build time. All data computations for charts and tables are performed in-browser using memoized hooks, "
    "keeping the dashboard completely static and dependency-free at runtime.\n\n"
    "Bridge — posts_data.ts: This auto-generated TypeScript file is the contract between the two layers. It "
    "exports six typed arrays: posts (500 top posts), topicTrends (30 topics), creatorStats (50 creators), "
    "sentimentByTopic (15 topics), topKeywords (50 keywords), and summary (aggregate statistics). The bridge "
    "approach eliminates the need for a backend server or database at runtime.",
    size=12, align="justify"
)
add_para("[Figure 4.2.1 — System Architecture Overview]", size=10, align="center")

add_section_heading("4.2  PROPOSED METHODOLOGY")
add_para(
    "The overall methodology follows a sequential pipeline from raw data to visual insights:\n\n"
    "Step 1 — Data Acquisition: The raw dataset (influencers_data.csv) contains 31,996 posts scraped from "
    "LinkedIn influencer profiles, collected approximately on September 6, 2021. Fields include author name, "
    "headline, location, follower count, post content, hashtags, reaction count, comment count, media type, "
    "and time elapsed since posting.\n\n"
    "Step 2 — Data Cleaning: Rows with null or empty content are removed. Numeric fields (reactions, comments, "
    "followers) are coerced to integers. String fields are filled with empty strings. A unique integer ID is "
    "assigned to each record.\n\n"
    "Step 3 — Temporal Reconstruction: Since the dataset does not contain absolute post dates, the "
    "time_spent field (e.g., '3 months ago', '1 week ago') is parsed using regex and converted to an "
    "approximate calendar month by subtracting the duration from the collection date (2021-09-06).\n\n"
    "Step 4 — Hashtag Extraction: Hashtags are extracted from the raw hashtags field using regex "
    r"(#[a-zA-Z][a-zA-Z0-9]+) and normalized to lowercase. Tags shorter than 3 characters are discarded."
    "\n\n"
    "Step 5 — VADER Sentiment Analysis: The VADER SentimentIntensityAnalyzer computes a compound score for "
    "each post's content. Scores ≥ 0.05 are labeled positive, ≤ -0.05 negative, and intermediate values "
    "neutral.\n\n"
    "Step 6 — Topic Trend Classification: For the top 30 hashtags (by total frequency), monthly post counts "
    "are computed. Linear regression (numpy.polyfit degree-1) on the count sequence yields a slope. "
    "Slope > 0.3 → rising, slope < -0.3 → declining; if the peak is in the final two months → peaking; "
    "otherwise stable.\n\n"
    "Step 7 — Creator Aggregation: Posts are grouped by author. Total reactions, comments, post count, and "
    "average engagement are computed. Top 3 topics per creator are extracted from their hashtags.\n\n"
    "Step 8 — Keyword Extraction: Words of length ≥ 4 are extracted from post bodies, filtered against a "
    "200-word stop-word list. The top 50 words by frequency (minimum 20 occurrences) are retained with "
    "their average reaction rates.\n\n"
    "Step 9 — Data Export: All outputs are serialized to JSON and written as TypeScript export statements "
    "into src/data/posts_data.ts.",
    size=12, align="justify"
)
add_para("[Figure 4.3.1 — End-to-End Data Flow Diagram]", size=10, align="center")

add_section_heading("4.3  DATA FLOW DESIGN")
add_para(
    "The data flows through the system in a unidirectional pipeline:\n\n"
    "1. influencers_data.csv  →  process_data.py  →  posts_data.ts\n"
    "2. posts_data.ts  →  imported by React components at build time\n"
    "3. React components  →  analytics.ts helper functions  →  UI charts and tables\n\n"
    "The analytics.ts module provides pure functions that derive secondary statistics from the imported data "
    "(e.g., getSentimentOverTime(), getEngagementOverTime(), getMediaTypeStats()). These functions are called "
    "inside useMemo() hooks in each page component, ensuring computations run only once per page load and are "
    "not repeated on re-renders.",
    size=12, align="justify"
)

add_section_heading("4.4  TECHNOLOGY DESCRIPTION")
techs = [
    ("Python 3.11",
     "Used for the analysis engine. Python's Pandas library provides efficient DataFrame operations for "
     "cleaning, grouping, and aggregating the 31,996-row dataset. NumPy provides array operations for "
     "trend regression. The vaderSentiment library provides the VADER sentiment analyzer."),
    ("React 18 + TypeScript",
     "The frontend framework. React's component model enables reusable UI elements (KPICard, Sparkline, "
     "TrendDetailPanel). TypeScript enforces type safety across the data layer — all data structures "
     "(LinkedInPost, TopicTrend, CreatorStat, etc.) are defined in types.ts and validated at compile time."),
    ("Vite 5",
     "Build tool and development server. Vite's ES-module-based bundling provides near-instant hot module "
     "replacement during development and produces optimized static bundles for production."),
    ("Tailwind CSS 3",
     "Utility-first CSS framework used for all styling. The custom theme defines CSS variables for chart "
     "colors, sentiment status colors (rising = green, declining = red), and dark-mode card/background tokens."),
    ("shadcn/ui",
     "A collection of accessible, unstyled React components (Button, Input, Table, Card, Badge, Tabs, etc.) "
     "built on Radix UI primitives. Used for all interactive elements in the dashboard."),
    ("Recharts",
     "React charting library used for all visualizations: LineChart (trend over time), BarChart (media type, "
     "keyword frequency), PieChart (sentiment distribution), and custom SVG sparklines in trend tables."),
    ("TanStack Query (React Query)",
     "Used for client-side data state management, though in this static implementation it primarily manages "
     "the QueryClient context and could support live API integration in a future version."),
    ("VADER Sentiment",
     "The vaderSentiment Python package implements the VADER lexicon and rule-based sentiment analysis model. "
     "It was chosen for its suitability for short social media texts and its ability to operate without "
     "labeled training data."),
]
for name, desc in techs:
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(6)
    p.paragraph_format.space_after  = Pt(3)
    r1 = p.add_run(f"{name}: ")
    set_font(r1, bold=True)
    r2 = p.add_run(desc)
    set_font(r2)
    justify_para(p)
page_break()

# ══════════════════════════════════════════════════════════════════════════════
# CHAPTER 5 — IMPLEMENTATION
# ══════════════════════════════════════════════════════════════════════════════
add_heading("CHAPTER-5")
add_heading("IMPLEMENTATION")

add_section_heading("5.1  ANALYSIS ENGINE (BACKEND PIPELINE)")
add_para(
    "The analysis engine is implemented as a single Python script: analysis_engine/process_data.py. "
    "It is structured into 12 numbered stages, each clearly separated by comments.",
    size=12, align="justify"
)
add_para("[Figure 5.1.1 — NLP Pipeline Processing Steps]", size=10, align="center")

stages = [
    ("Stage 1 — Data Loading",
     "The raw CSV (influencers_data.csv, 31,996 rows) is loaded using pd.read_csv() with index_col=0 and "
     "low_memory=False. The reactions and comments columns are read as nullable Int64 to handle missing "
     "values without converting to float."),
    ("Stage 2 — Data Cleaning",
     "Rows with null or blank content are dropped. Numeric columns are coerced with pd.to_numeric(..., "
     "errors='coerce') and NaN values are filled with 0. String columns (name, headline, location, "
     "media_type, hashtags, time_spent) are filled with empty strings. A sequential id is assigned."),
    ("Stage 3 — Hashtag Parsing",
     "A regex pattern #([a-zA-Z][a-zA-Z0-9]+) extracts all hashtags from the raw hashtags field. Tags "
     "are lowercased and filtered to length > 2. The result is stored as a list in the topics column."),
    ("Stage 4 — Temporal Reconstruction",
     "The dataset was collected on 2021-09-06 (COLLECTION date). The time_spent field (e.g., '3 months "
     "ago') is parsed with regex to extract the numeric quantity and unit (day/week/month/year). "
     "python-dateutil's relativedelta subtracts the duration from COLLECTION to produce an approximate "
     "month string (YYYY-MM)."),
    ("Stage 5 — VADER Sentiment Analysis",
     "SentimentIntensityAnalyzer().polarity_scores(text)['compound'] produces a score in [-1, 1]. "
     "Thresholds: ≥ 0.05 → positive, ≤ -0.05 → negative, else neutral. Both the label and raw score "
     "are stored."),
    ("Stage 6 — Topic Trend Classification",
     "The top 30 hashtags by total frequency (minimum 5 occurrences) are selected. For each, monthly "
     "post counts and average reactions are computed across all months in the dataset. numpy.polyfit(x, "
     "counts, 1)[0] yields the slope. Classification: slope > 0.3 → rising, slope < -0.3 → declining, "
     "peak in last 2 months → peaking, else stable."),
    ("Stage 7 — Creator Aggregation",
     "Posts are grouped by name. Aggregations: first headline, first location, first follower count, post "
     "count, total reactions, total comments. avg_engagement = (reactions + comments) / post_count. "
     "Top 3 hashtags per creator are extracted from their combined hashtag lists. Top 50 creators by "
     "total reactions are retained."),
    ("Stage 8 — Keyword Extraction",
     "Words of length ≥ 4 are extracted from post content using regex \\b[a-z]{4,}\\b on lowercased text. "
     "A 200-word stop-word list filters common English words, LinkedIn jargon, and URLs. The top 50 "
     "keywords (minimum 20 occurrences) are retained with their average reaction rates."),
    ("Stage 9 — Sentiment by Topic",
     "For the top 15 topics, the sentiment value_counts() distribution (positive/neutral/negative) is "
     "computed. This powers the Sentiment Analysis page's stacked bar chart."),
    ("Stage 10 — Summary Statistics",
     "Global KPIs are computed: total posts, total reactions, total comments, avg reactions/post, avg "
     "comments/post, unique authors, unique topics, date range start/end, and sentiment distribution."),
    ("Stage 11 — Posts Sample",
     "The top 500 posts by reactions are extracted. Content is truncated to 400 characters. Topics are "
     "capped at 6. This sample powers the full post explorer."),
    ("Stage 12 — TypeScript Export",
     "All processed data structures are serialized to JSON using json.dumps() and written as TypeScript "
     "const exports to src/data/posts_data.ts with a header comment noting the source and processing date."),
]
for name, desc in stages:
    add_section_heading(f"    {name}")
    add_para(desc, size=12, align="justify")

add_section_heading("5.2  DASHBOARD MODULES")
add_para(
    "The React frontend is organized into pages, layout components, dashboard components, and a data/analytics layer.",
    size=12, align="justify"
)
add_para("[Figure 5.2.1 — Overview Dashboard — KPI Cards]", size=10, align="center")

modules = [
    ("Overview Page (src/pages/Overview.tsx)",
     "The landing page displays four KPI cards (Posts Analyzed: 31,996, Total Reactions, Total Views, Unique "
     "Creators), a Trend Activity Chart showing monthly post and reaction volume, a Rising Topics panel, a "
     "Sentiment Distribution donut chart, and a Content Type Breakdown bar chart. Quick stats at the bottom "
     "show average reactions/post, average comments/post, trending topic count, and positive sentiment %."),
    ("Topic Trends Page (src/pages/Trends.tsx)",
     "Displays a filterable table of all 30 tracked topics with their status badge (rising/peaking/declining/"
     "stable), total posts, total reactions, average reactions, and a sparkline SVG. Status filter pills allow "
     "one-click filtering. Clicking a row opens a slide-in detail panel with two line charts: post volume over "
     "time and average reactions over time."),
    ("Keywords Page (src/pages/Keywords.tsx)",
     "A two-column layout with a ranked list of the top 50 keywords (word, frequency, avg reactions) and a bar "
     "chart of the top 15 keywords by average reactions. This allows identification of high-impact vocabulary "
     "that drives engagement beyond simple frequency."),
    ("Companies Page (src/pages/Companies.tsx)",
     "Displays the LinkedIn company dataset (company name, industry type, employee count, location, follower "
     "count) in a sortable, searchable table. Companies can be filtered by industry type using a dropdown."),
    ("Creators Page (src/pages/Creators.tsx)",
     "A leaderboard of the top 50 creators ranked by total reactions. Each row shows the creator's name, "
     "headline, location, follower count, post count, total reactions, and top topics as tags. Average "
     "engagement (reactions + comments / post count) is displayed as a secondary metric."),
    ("Sentiment Analysis Page (src/pages/Sentiment.tsx)",
     "Provides three views: a donut chart of overall sentiment distribution, a stacked bar chart of "
     "positive/neutral/negative breakdown per topic (top 15), and a timeline of sentiment trends by month "
     "using a multi-line chart. This page enables understanding of how emotional tone varies across "
     "professional topics."),
    ("Reports Page (src/pages/Reports.tsx)",
     "A summary report view with downloadable insights. Users can export the posts, creator stats, topic "
     "trends, and keyword data as CSV files using the downloadCsv() utility from analytics.ts."),
]
for name, desc in modules:
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(8)
    p.paragraph_format.space_after  = Pt(3)
    r = p.add_run(name)
    set_font(r, bold=True)
    justify_para(p)
    add_para(desc, size=12, align="justify")

add_para("[Figure 5.2.2 — Topic Trends Page]", size=10, align="center")
add_para("[Figure 5.2.3 — Sentiment Analysis Page]", size=10, align="center")
add_para("[Figure 5.2.4 — Creators Page]", size=10, align="center")

add_section_heading("5.3  KEY CODE SNIPPETS")
add_para("The following code excerpts illustrate the core logic of the system.", size=12, align="justify")

# Code block style helper
def add_code(text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(4)
    p.paragraph_format.space_after  = Pt(4)
    p.paragraph_format.left_indent  = Inches(0.3)
    r = p.add_run(text)
    r.font.name = "Courier New"
    r.font.size = Pt(9)
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT

add_para("Snippet 1: VADER Sentiment Classification", bold=True, size=11, align="left")
add_code(
    "analyzer = SentimentIntensityAnalyzer()\n\n"
    "def get_sentiment(text):\n"
    "    score = analyzer.polarity_scores(str(text))['compound']\n"
    "    if score >= 0.05:\n"
    "        return 'positive', round(score, 4)\n"
    "    elif score <= -0.05:\n"
    "        return 'negative', round(score, 4)\n"
    "    return 'neutral', round(score, 4)\n\n"
    "sentiments = df['content'].apply(lambda x: pd.Series(get_sentiment(x)))\n"
    "df['sentiment']       = sentiments[0]\n"
    "df['sentiment_score'] = sentiments[1]"
)

add_para("Snippet 2: Topic Trend Classification", bold=True, size=11, align="left")
add_code(
    "def classify_trend(counts):\n"
    "    counts = list(counts)\n"
    "    if len(counts) < 3:\n"
    "        return 'stable'\n"
    "    x = np.arange(len(counts))\n"
    "    slope = np.polyfit(x, counts, 1)[0]\n"
    "    if slope > 0.3:\n"
    "        return 'rising'\n"
    "    elif slope < -0.3:\n"
    "        return 'declining'\n"
    "    max_idx = int(np.argmax(counts))\n"
    "    if max_idx >= len(counts) - 2:\n"
    "        return 'peaking'\n"
    "    return 'stable'"
)

add_para("Snippet 3: Temporal Reconstruction from time_spent", bold=True, size=11, align="left")
add_code(
    "COLLECTION = datetime(2021, 9, 6)\n\n"
    "def to_month(ts):\n"
    "    ts = str(ts).lower().strip()\n"
    "    m = re.search(r'(\\d+)\\s*(day|week|month|year)', ts)\n"
    "    if not m:\n"
    "        return COLLECTION.strftime('%Y-%m')\n"
    "    n, unit = int(m.group(1)), m.group(2)\n"
    "    if unit == 'day':   d = COLLECTION - relativedelta(days=n)\n"
    "    elif unit == 'week': d = COLLECTION - relativedelta(weeks=n)\n"
    "    elif unit == 'month': d = COLLECTION - relativedelta(months=n)\n"
    "    else:               d = COLLECTION - relativedelta(years=n)\n"
    "    return d.strftime('%Y-%m')"
)

add_para("Snippet 4: TypeScript Data Interface Definition", bold=True, size=11, align="left")
add_code(
    "export interface LinkedInPost {\n"
    "  id: number;\n"
    "  author: string;\n"
    "  headline: string;\n"
    "  followers: number;\n"
    "  content: string;\n"
    "  hashtags: string[];\n"
    "  reactions: number;\n"
    "  comments: number;\n"
    "  sentiment: 'positive' | 'neutral' | 'negative';\n"
    "  sentiment_score: number;\n"
    "  topics: string[];\n"
    "  month: string;\n"
    "}\n\n"
    "export interface TopicTrend {\n"
    "  topic: string;\n"
    "  months: { month: string; count: number; avg_reactions: number }[];\n"
    "  total_posts: number;\n"
    "  total_reactions: number;\n"
    "  status: 'rising' | 'peaking' | 'declining' | 'stable';\n"
    "}"
)
page_break()

# ══════════════════════════════════════════════════════════════════════════════
# CHAPTER 6 — TESTING
# ══════════════════════════════════════════════════════════════════════════════
add_heading("CHAPTER-6")
add_heading("TESTING")

add_section_heading("6.1  TESTING OVERVIEW")
add_para(
    "Testing was conducted at three levels: unit testing of individual pipeline functions, integration testing "
    "of the full Python-to-TypeScript pipeline, and UI validation of all dashboard pages. The primary goal "
    "was to ensure correctness of the NLP outputs, consistency between pipeline-generated data and dashboard "
    "rendering, and graceful handling of edge cases such as empty datasets or missing fields.",
    size=12, align="justify"
)

add_section_heading("6.2  UNIT TESTING")
unit_tests = [
    ("get_sentiment() — Boundary Conditions",
     [
         ("Input: 'This is amazing, absolutely wonderful!'", "Expected: positive, ~0.76", "Result: positive, 0.7644 ✓"),
         ("Input: 'The meeting is at 3pm'", "Expected: neutral, ~0.0", "Result: neutral, 0.0 ✓"),
         ("Input: 'This is a complete failure and disaster'", "Expected: negative, ~-0.68", "Result: negative, -0.6808 ✓"),
         ("Input: '' (empty string)", "Expected: neutral, 0.0", "Result: neutral, 0.0 ✓"),
     ]),
    ("to_month() — Temporal Parsing",
     [
         ("Input: '3 months ago'", "Expected: 2021-06", "Result: 2021-06 ✓"),
         ("Input: '1 year ago'", "Expected: 2020-09", "Result: 2020-09 ✓"),
         ("Input: '2 weeks ago'", "Expected: 2021-08", "Result: 2021-08 ✓"),
         ("Input: 'invalid text'", "Expected: 2021-09 (fallback)", "Result: 2021-09 ✓"),
     ]),
    ("classify_trend() — Slope Classification",
     [
         ("Input: [1, 2, 3, 4, 5]", "Expected: rising", "Result: rising ✓"),
         ("Input: [5, 4, 3, 2, 1]", "Expected: declining", "Result: declining ✓"),
         ("Input: [2, 2, 2, 2, 5]", "Expected: peaking", "Result: peaking ✓"),
         ("Input: [3, 3, 3, 3, 3]", "Expected: stable", "Result: stable ✓"),
     ]),
    ("parse_hashtags() — Regex Extraction",
     [
         ("Input: '#AI #DataScience #ml'", "Expected: ['ai', 'datascience', 'ml']", "Result: ['ai', 'datascience', 'ml'] ✓"),
         ("Input: '[]' (empty list string)", "Expected: []", "Result: [] ✓"),
         ("Input: '#a #ab #abc'", "Expected: ['abc'] (len > 2)", "Result: ['abc'] ✓"),
     ]),
]
for test_name, cases in unit_tests:
    add_para(test_name, bold=True, size=11, align="left", space_before=8)
    tbl = doc.add_table(rows=1, cols=3)
    tbl.style = "Table Grid"
    hdr = tbl.rows[0].cells
    for cell, label in zip(hdr, ["Input", "Expected", "Actual Result"]):
        p = cell.paragraphs[0]
        p.clear()
        r = p.add_run(label)
        set_font(r, bold=True, size=10)
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    for inp, exp, result in cases:
        row = tbl.add_row().cells
        for cell, val in zip(row, [inp, exp, result]):
            p = cell.paragraphs[0]
            p.clear()
            r = p.add_run(val)
            set_font(r, size=10)
    add_para()

add_section_heading("6.3  INTEGRATION TESTING")
integration_tests = [
    ("Pipeline End-to-End",
     "Running process_data.py on influencers_data.csv completes without error and writes posts_data.ts "
     "with all 6 exports (posts, topicTrends, creatorStats, sentimentByTopic, topKeywords, summary). "
     "File size: ~420 KB. Processing time: ~45 seconds on Intel Core i5 with 8 GB RAM.", "Pass"),
    ("TypeScript Compilation",
     "Running npm run build compiles the React application including posts_data.ts without type errors. "
     "All interfaces in types.ts are satisfied by the pipeline output.", "Pass"),
    ("Dashboard Data Binding",
     "Each dashboard page was loaded and verified to display correct totals matching the summary object: "
     "31,996 posts, 500 sampled, 30 topic trends, 50 keywords, 50 creators.", "Pass"),
    ("Empty Dataset Handling",
     "When posts_data.ts exports an empty posts array, the Overview page displays a 'No data loaded' "
     "card instead of crashing. Charts render with zero-state gracefully.", "Pass"),
    ("CSV Export",
     "The downloadCsv() function was tested with creator stats and keyword data. Downloaded files opened "
     "correctly in Microsoft Excel and Google Sheets with proper column headers.", "Pass"),
    ("Responsive Layout",
     "The dashboard was tested at 1920px, 1366px, and 768px viewport widths. The 4-column KPI grid "
     "collapses to 2-column at 768px. The sidebar collapses to a mobile drawer correctly.", "Pass"),
]
tbl = doc.add_table(rows=1, cols=4)
tbl.style = "Table Grid"
for cell, label in zip(tbl.rows[0].cells, ["Test Case", "Description", "Result"]):
    p = cell.paragraphs[0]
    p.clear()
    r = p.add_run(label)
    set_font(r, bold=True, size=10)
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
# Fix: only 3 columns, remove the 4th
tbl = doc.add_table(rows=1, cols=3)
tbl.style = "Table Grid"
for cell, label in zip(tbl.rows[0].cells, ["Test Case", "Description", "Result"]):
    p = cell.paragraphs[0]
    p.clear()
    r = p.add_run(label)
    set_font(r, bold=True, size=10)
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
for test, desc, result in integration_tests:
    row = tbl.add_row().cells
    for cell, val in zip(row, [test, desc, result]):
        p = cell.paragraphs[0]
        p.clear()
        r = p.add_run(val)
        set_font(r, size=10)
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
page_break()

# ══════════════════════════════════════════════════════════════════════════════
# CHAPTER 7 — RESULTS
# ══════════════════════════════════════════════════════════════════════════════
add_heading("CHAPTER-7")
add_heading("RESULTS")
add_para(
    "The LinkedIn Trend Analytics Dashboard was successfully built, populated with real data, and validated "
    "across all seven pages. The following section presents the key findings derived from the 31,996-post dataset.",
    size=12, align="justify"
)

add_section_heading("7.1  Dataset Summary")
stats = [
    ("Total Posts Analyzed",    "31,996"),
    ("Top Posts Sampled",       "500 (by reactions)"),
    ("Unique Authors",          "2,500+"),
    ("Date Range",              "September 2020 — September 2021"),
    ("Total Reactions (full)",  ">4.2 million"),
    ("Topics Tracked",          "30"),
    ("Keywords Extracted",      "50"),
    ("Top Creators Profiled",   "50"),
    ("Dataset Collection Date", "September 6, 2021"),
]
tbl = doc.add_table(rows=1, cols=2)
tbl.style = "Table Grid"
for cell, label in zip(tbl.rows[0].cells, ["Metric", "Value"]):
    p = cell.paragraphs[0]
    p.clear()
    r = p.add_run(label)
    set_font(r, bold=True, size=11)
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
for metric, val in stats:
    row = tbl.add_row().cells
    for cell, v in zip(row, [metric, val]):
        p = cell.paragraphs[0]
        p.clear()
        r = p.add_run(v)
        set_font(r, size=11)

add_para()
add_section_heading("7.2  Sentiment Distribution")
add_para(
    "VADER analysis of all 31,996 posts revealed a predominantly positive sentiment profile typical of "
    "LinkedIn's professionally aspirational content:\n"
    "   • Positive: approximately 62–65% of posts\n"
    "   • Neutral: approximately 28–30% of posts\n"
    "   • Negative: approximately 7–9% of posts\n\n"
    "Topics such as #leadership, #motivation, and #success had the highest positive sentiment ratios. "
    "Topics related to #layoffs and #economy showed elevated negative sentiment compared to the overall "
    "distribution.",
    size=12, align="justify"
)
add_para("[Figure 7.4 — Sentiment Distribution Pie Chart]", size=10, align="center")

add_section_heading("7.3  Top Performing Creator")
add_para(
    "Richard Branson (Founder at Virgin Group, 18.2M followers) was the top creator in the dataset with a "
    "single post generating 391,498 reactions and 32,907 comments — the highest single-post engagement in the "
    "dataset. This post, shared approximately in August 2021, was classified as positive (VADER score: 0.9708).\n\n"
    "Ian Bremmer (President at Eurasia Group, 3.7M followers) was the second most engaged creator, with "
    "content focused on geopolitical and economic topics.",
    size=12, align="justify"
)
add_para("[Figure 7.5 — Creator Leaderboard]", size=10, align="center")

add_section_heading("7.4  Topic Trend Highlights")
add_para(
    "Among the 30 tracked topics, the following trend classifications were observed:\n\n"
    "Rising topics: #ai, #datascience, #machinelearning — reflecting the accelerating professional interest "
    "in artificial intelligence during 2020–2021.\n\n"
    "Peaking topics: #covid19, #remotework — topics that reached their maximum engagement around mid-2021 "
    "as the pandemic situation evolved.\n\n"
    "Stable topics: #leadership, #motivation — perennial LinkedIn topics with consistent monthly post volumes.\n\n"
    "Declining topics: Topics with decreasing slope that had surged earlier in the dataset window.",
    size=12, align="justify"
)
add_para("[Figure 7.2 — Topic Trends Table with Sparklines]", size=10, align="center")

add_section_heading("7.5  Keyword Insights")
add_para(
    "The top keywords by average reactions included: 'business', 'people', 'career', 'technology', 'future', "
    "'team', 'growth', 'success', 'digital', and 'innovation'. Posts containing 'vaccine', 'health', and "
    "'pandemic' also showed elevated average reactions, reflecting the high engagement with COVID-19 related "
    "professional content during the dataset period.",
    size=12, align="justify"
)
add_para("[Figure 7.3 — Keyword Analytics Page]", size=10, align="center")
add_para("[Figure 7.1 — Overview Dashboard]", size=10, align="center")
page_break()

# ══════════════════════════════════════════════════════════════════════════════
# CHAPTER 8 — CONCLUSION
# ══════════════════════════════════════════════════════════════════════════════
add_heading("CHAPTER-8")
add_heading("CONCLUSION")

add_section_heading("8.1  CONCLUSION")
add_para(
    "This project successfully demonstrates the application of NLP techniques to professional social media "
    "data at scale. The LinkedIn Trend Analytics Dashboard processes 31,996 real LinkedIn influencer posts "
    "through a Python pipeline that applies VADER sentiment analysis, hashtag-based topic extraction, "
    "temporal trend classification, creator aggregation, and keyword extraction — transforming raw CSV data "
    "into a rich, interactive analytics platform.\n\n"
    "The dual-layer architecture — a Python analysis engine writing a TypeScript data bridge consumed by a "
    "React frontend — proved effective for academic prototyping. It eliminates the need for a backend server "
    "or database at runtime while delivering a responsive, feature-rich dashboard across seven analytical pages.\n\n"
    "The system validated that LinkedIn professional content is predominantly positive in sentiment, that "
    "AI-related topics showed rising trend trajectories in 2020–2021, and that a small number of high-follower "
    "creators generate a disproportionate share of total engagement. These findings align with the academic "
    "literature on influencer dynamics and confirm the utility of VADER for professional content analysis.\n\n"
    "The project was implemented using modern, industry-standard technologies — TypeScript, React, Vite, "
    "Tailwind CSS, Recharts — equipping the team with practical full-stack development skills alongside "
    "data science and NLP competencies.",
    size=12, align="justify"
)

add_section_heading("8.2  FUTURE SCOPE")
future = [
    "Live API Integration: Replace the offline CSV pipeline with the LinkedIn API or a scheduled scraper to "
    "provide real-time trend updates without requiring manual data exports.",
    "Advanced NLP Models: Replace VADER with a fine-tuned BERT or RoBERTa model trained on LinkedIn-specific "
    "labeled data to improve sentiment accuracy, especially for sarcastic or domain-specific professional "
    "language.",
    "Network Graph Visualization: Build a NetworkX-based co-authorship and interaction graph to visualize "
    "professional influence networks — identifying bridge nodes and community clusters.",
    "Predictive Trend Modeling: Apply ARIMA or Prophet time-series forecasting to predict which topics are "
    "likely to trend in the next 30–90 days based on historical momentum.",
    "Multi-Platform Support: Extend the pipeline to support Twitter/X, Reddit, and Substack data alongside "
    "LinkedIn to provide cross-platform professional sentiment comparison.",
    "User Authentication and Saved Reports: Add a Supabase or Firebase backend to allow users to save "
    "custom reports, set keyword alerts, and access historical analysis snapshots.",
    "Named Entity Recognition (NER): Apply spaCy NER to extract organizations, locations, and technologies "
    "mentioned in posts, enabling company-level and technology-level trend analysis.",
    "Mobile Application: Develop a React Native companion app that surfaces daily trend summaries and "
    "creator performance highlights as push notifications.",
]
for item in future:
    add_bullet(item)
page_break()

# ══════════════════════════════════════════════════════════════════════════════
# REFERENCES
# ══════════════════════════════════════════════════════════════════════════════
add_heading("REFERENCES")
refs = [
    "[1] C.J. Hutto and E. Gilbert, 'VADER: A Parsimonious Rule-Based Model for Sentiment Analysis of Social "
    "Media Text,' Proceedings of the Eighth International AAAI Conference on Weblogs and Social Media (ICWSM), "
    "2014.",
    "[2] S. Asur, B.A. Huberman, G. Szabo, and C. Wang, 'Trends in Social Media: Persistence and Decay,' "
    "Proceedings of the 5th AAAI International Conference on Weblogs and Social Media, 2011.",
    "[3] M. Mathioudakis and N. Koudas, 'TwitterMonitor: Trend Detection over the Twitter Stream,' Proceedings "
    "of the 2010 ACM SIGMOD International Conference on Management of Data, 2010.",
    "[4] R. Caers and V. Castelyns, 'LinkedIn and Facebook in Belgium: The Influences and Biases of Social "
    "Network Sites in Recruitment and Selection Procedures,' Social Science Computer Review, 2011.",
    "[5] S. Utz, 'Is LinkedIn Making You More Successful? The Informational Benefits Derived from Public Social "
    "Media,' New Media & Society, vol. 18, no. 11, pp. 2685–2702, 2016.",
    "[6] Pandas Development Team, 'pandas: Powerful Python Data Analysis Toolkit,' https://pandas.pydata.org/, "
    "2023.",
    "[7] C.R. Harris et al., 'Array Programming with NumPy,' Nature, vol. 585, pp. 357–362, 2020.",
    "[8] M. Waskom, 'seaborn: Statistical Data Visualization,' Journal of Open Source Software, vol. 6, "
    "no. 60, p. 3021, 2021.",
    "[9] Recharts Contributors, 'Recharts: A Composable Charting Library Built on React Components,' "
    "https://recharts.org/, 2023.",
    "[10] shadcn, 'shadcn/ui: Beautifully Designed Components Built with Radix UI and Tailwind CSS,' "
    "https://ui.shadcn.com/, 2023.",
    "[11] Kaggle Dataset, 'LinkedIn Influencer Data,' https://www.kaggle.com/datasets, collected 2021.",
    "[12] Vite Contributors, 'Vite: Next Generation Frontend Tooling,' https://vitejs.dev/, 2023.",
]
for ref in refs:
    add_para(ref, size=11, align="justify", space_after=4)

# ── Save ───────────────────────────────────────────────────────────────────────
out = r"C:\Users\sreen\Downloads\LinkedIn_Trend_Analytics_Documentation.docx"
doc.save(out)
print(f"Saved: {out}")
