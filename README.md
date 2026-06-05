# MarketMind AI 🧠
### Marketing Intelligence Command Center

> *"Centralized AI command center that monitors competitors, analyzes campaigns, generates content strategies, and tracks marketing performance."*

![MarketMind AI](https://img.shields.io/badge/MarketMind-AI%20Command-00d4ff?style=for-the-badge&labelColor=04060e)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)

---

## 📸 Overview

MarketMind AI is a **full-featured marketing intelligence dashboard** demo built with vanilla HTML, CSS, and JavaScript. It simulates a real-world AI-powered marketing command center used by growth and marketing teams to centralize their intelligence pipeline.

Designed for portfolio showcases targeting roles in **Marketing Automation**, **HubSpot**, and **AI Marketing**.

---

## ✨ Features

| Module | Description |
|---|---|
| 🏠 **Dashboard** | KPI cards with animated bars, revenue vs spend chart, traffic by channel donut, AI insight alerts, and live activity feed |
| 🔍 **Competitor Tracking** | Monitor 5 competitors — share of voice, sentiment scores, threat levels, weekly content cadence |
| 📱 **Social Analytics** | Cross-platform metrics (Twitter/X, Instagram, LinkedIn, TikTok), follower growth chart, engagement comparison, top posts table |
| 🤖 **AI Insights** | Prioritized AI recommendations (Critical / Opportunity / Info), performance prediction chart, trending topics tracker |
| 📅 **Content Planning** | Full June editorial calendar with color-coded content types, publishing rate stats, AI-generated content idea cards |
| 👥 **Influencer Hub** | Nano/Micro/Macro influencer discovery with engagement rates, per-post cost, platform coverage, and filter controls |
| 📊 **Campaign Reporting** | Live/ended/draft campaigns with ROI tracking, budget vs revenue chart, and a conversion funnel visualization |

---

## 🛠 Tech Stack

- **Frontend** — Vanilla HTML5 · CSS3 · JavaScript ES6+
- **Charts** — [Chart.js 4.x](https://www.chartjs.org/) via CDN
- **Fonts** — [Orbitron](https://fonts.google.com/specimen/Orbitron) · [DM Sans](https://fonts.google.com/specimen/DM+Sans) · [DM Mono](https://fonts.google.com/specimen/DM+Mono) (Google Fonts)
- **Icons** — Inline SVG (Heroicons-style, zero dependencies)
- **Build tool** — None. Zero config. Open and run.

---

## 🚀 Quick Start

### Option 1 — Open directly
```bash
git clone https://github.com/YOUR_USERNAME/marketmind-ai.git
cd marketmind-ai
open index.html        # macOS
# or
start index.html       # Windows
# or
xdg-open index.html    # Linux
```

### Option 2 — Local dev server
```bash
# Python
python3 -m http.server 8080

# Node.js (npx)
npx serve .

# VS Code
# Install "Live Server" extension → right-click index.html → Open with Live Server
```
Then visit `http://localhost:8080`

---

## 📁 Project Structure

```
marketmind-ai/
│
├── index.html       ← App shell + all 7 section templates
├── styles.css       ← Complete design system (tokens, components, responsive)
├── app.js           ← Navigation logic + all Chart.js initializations
└── README.md        ← You're here
```

No build step. No npm install. No bundler. Just three files.

---

## 🎨 Design System

### Color Palette
```
Background   #04060e  → #080c18  → #0f1629
Accent Cyan  #00d4ff  (primary actions, highlights, live indicators)
Accent Amber #f59e0b  (warnings, secondary metrics, drafts)
Accent Green #10b981  (success, positive trends, live campaigns)
Accent Red   #ef4444  (alerts, high threats, negative trends)
Accent Violet #8b5cf6 (influencers, tertiary data)
```

### Typography
```
Display / Brand  →  Orbitron (headings, section titles, KPI values)
Body             →  DM Sans  (paragraphs, labels, UI text)
Data / Code      →  DM Mono  (metrics, timestamps, badges, nav labels)
```

### Aesthetic
Dark space / military command center meets Bloomberg Terminal. Dense data layout optimized for information density without sacrificing readability.

---

## 📊 Data Note

All data in this demo is **simulated** for demonstration purposes only.

### Production Integration Ideas
- **HubSpot API** — Pull real CRM pipeline, deal stages, email metrics
- **Twitter/X API v2** — Live follower counts, engagement, top tweets
- **Instagram Graph API** — Post reach, story views, audience demographics
- **LinkedIn Marketing API** — Page follower growth, sponsored content performance
- **OpenAI / Anthropic API** — Power the AI Insights section with real LLM analysis
- **Google Analytics 4** — Replace channel traffic data with real session data
- **Semrush / Ahrefs API** — Feed real competitor share of voice and keyword data

---

## 🧩 Extending the Project

### Add a new section
1. Add a nav item in `index.html` with `data-target="mySection"`
2. Add `<section class="section" id="mySection">` in main
3. Register the label in the `labels` object in `app.js`
4. Optionally add an init function in `chartInits` in `app.js`

### Connect to a real API
```javascript
// Example: fetch real campaign data
async function loadCampaignData() {
  const res  = await fetch('https://your-api.com/campaigns');
  const data = await res.json();
  renderCampaigns(data);
}
```

### Swap in real AI insights
```javascript
// Example: call Anthropic Claude API
const response = await fetch('https://api.anthropic.com/v1/messages', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'x-api-key': YOUR_KEY },
  body: JSON.stringify({
    model: 'claude-opus-4-5',
    messages: [{ role: 'user', content: `Analyze this marketing data: ${JSON.stringify(metrics)}` }]
  })
});
```

---

## 📱 Responsive

| Breakpoint | Layout |
|---|---|
| `> 1280px` | Full 2-column chart rows, all grids at maximum columns |
| `1100–1280px` | Charts stack to single column |
| `768–1100px` | KPI 2×2, competitor/platform/insight grids at 2 columns |
| `< 768px` | Mobile layout, sidebar hidden behind hamburger toggle |
| `< 480px` | Single column everything |

---

## 🏆 Perfect For

- 💼 Portfolio projects targeting **marketing tech** or **SaaS** roles
- 🤖 Demonstrating AI-augmented marketing tooling
- 🎓 Learning real-world dashboard architecture
- 🚀 A starting point for a production marketing analytics tool

---

## 📝 License

MIT License — free to use, fork, and adapt for personal or commercial projects.

---

<div align="center">
  <sub>Built as a portfolio demo · MarketMind AI · 2025</sub>
</div>
