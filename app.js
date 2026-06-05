/* ══════════════════════════════════════════════════════
   MarketMind AI — app.js
   Navigation + Chart.js Initializations
══════════════════════════════════════════════════════ */

'use strict';

// ── Chart.js Global Defaults ─────────────────────────
Chart.defaults.color           = '#7f94b8';
Chart.defaults.borderColor     = 'rgba(0, 212, 255, 0.07)';
Chart.defaults.font.family     = "'DM Mono', monospace";
Chart.defaults.font.size       = 11;

// ── Shared chart options helpers ──────────────────────
const tooltip = {
  backgroundColor : '#0d1224',
  borderColor     : 'rgba(0, 212, 255, 0.22)',
  borderWidth     : 1,
  padding         : 11,
  titleFont       : { family: "'Orbitron', monospace", size: 10 },
  bodyFont        : { family: "'DM Mono', monospace", size: 11 },
  cornerRadius    : 7,
};

const gridX = { color: 'rgba(0, 212, 255, 0.05)' };
const gridY = { color: 'rgba(0, 212, 255, 0.05)' };
const noBorder = { display: false };

// Registry of Chart instances keyed by canvas id
const charts = {};

function destroyChart(id) {
  if (charts[id]) { charts[id].destroy(); delete charts[id]; }
}

// ══════════════════════════════════════════════════════
// NAVIGATION
// ══════════════════════════════════════════════════════
const navItems   = document.querySelectorAll('.nav-item[data-target]');
const sections   = document.querySelectorAll('.section');
const breadcrumb = document.getElementById('breadcrumb');
const sidebar    = document.getElementById('sidebar');
const toggle     = document.getElementById('sidebarToggle');

const labels = {
  dashboard   : 'Dashboard',
  competitors : 'Competitors',
  social      : 'Social Analytics',
  insights    : 'AI Insights',
  content     : 'Content Planning',
  influencers : 'Influencer Hub',
  campaigns   : 'Campaigns',
};

const chartInits = {
  dashboard   : initDashboard,
  competitors : initCompetitors,
  social      : initSocial,
  insights    : initInsights,
  campaigns   : initCampaigns,
};

navItems.forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    const target = item.dataset.target;

    navItems.forEach(n => n.classList.remove('active'));
    sections.forEach(s => s.classList.remove('active'));

    item.classList.add('active');
    const sec = document.getElementById(target);
    if (sec) sec.classList.add('active');
    if (breadcrumb) breadcrumb.textContent = labels[target] || target;

    if (chartInits[target]) chartInits[target]();

    if (window.innerWidth < 768) sidebar.classList.remove('open');
  });
});

toggle && toggle.addEventListener('click', () => sidebar.classList.toggle('open'));

// Close sidebar when clicking outside on mobile
document.addEventListener('click', e => {
  if (window.innerWidth < 768
    && sidebar.classList.contains('open')
    && !sidebar.contains(e.target)
    && e.target !== toggle) {
    sidebar.classList.remove('open');
  }
});

// ══════════════════════════════════════════════════════
// DASHBOARD CHARTS
// ══════════════════════════════════════════════════════
function initDashboard() {
  // ── Performance: Revenue vs Spend line chart ─────
  const perfEl = document.getElementById('performanceChart');
  if (!perfEl) return;
  destroyChart('performanceChart');

  charts['performanceChart'] = new Chart(perfEl, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        {
          label      : 'Revenue ($K)',
          data       : [72, 85, 102, 89, 118, 128],
          borderColor: '#00d4ff',
          backgroundColor: createGradient(perfEl, '#00d4ff', 0.18, 0),
          tension    : 0.42,
          fill       : true,
          pointBackgroundColor: '#00d4ff',
          pointRadius: 4,
          pointHoverRadius: 6,
          borderWidth: 2,
        },
        {
          label      : 'Ad Spend ($K)',
          data       : [24, 26, 28, 26, 32, 38],
          borderColor: '#f59e0b',
          backgroundColor: 'transparent',
          tension    : 0.42,
          fill       : false,
          pointBackgroundColor: '#f59e0b',
          pointRadius: 4,
          pointHoverRadius: 6,
          borderWidth: 2,
          borderDash : [4, 3],
        },
      ],
    },
    options: {
      responsive         : true,
      maintainAspectRatio: false,
      interaction        : { mode: 'index', intersect: false },
      plugins            : { legend: { display: false }, tooltip },
      scales             : {
        x: { grid: gridX, border: noBorder },
        y: {
          grid  : gridY,
          border: noBorder,
          ticks : { callback: v => '$' + v + 'K', maxTicksLimit: 5 },
        },
      },
    },
  });

  // ── Channel Doughnut ─────────────────────────────
  destroyChart('channelChart');
  const chanEl = document.getElementById('channelChart');
  if (!chanEl) return;

  charts['channelChart'] = new Chart(chanEl, {
    type: 'doughnut',
    data: {
      labels  : ['Organic', 'Social', 'Email', 'Paid'],
      datasets: [{
        data           : [38, 27, 19, 16],
        backgroundColor: ['#00d4ff', '#f59e0b', '#10b981', '#8b5cf6'],
        borderWidth    : 0,
        hoverOffset    : 5,
      }],
    },
    options: {
      responsive         : true,
      maintainAspectRatio: false,
      cutout             : '73%',
      plugins            : { legend: { display: false }, tooltip },
    },
  });
}

// ══════════════════════════════════════════════════════
// COMPETITORS CHARTS
// ══════════════════════════════════════════════════════
function initCompetitors() {
  const voiceEl = document.getElementById('voiceChart');
  if (!voiceEl) return;
  destroyChart('voiceChart');

  const brands  = ['Your Brand', 'HubSpot', 'Mailchimp', 'ActiveCampaign', 'Klaviyo', 'Marketo'];
  const shares  = [28, 34, 22, 18, 14, 12];
  const colors  = ['#00d4ff', '#ff7a59', '#ffe01b', '#356ae6', '#8b5cf6', '#5c4ee5'];

  charts['voiceChart'] = new Chart(voiceEl, {
    type: 'bar',
    data: {
      labels  : brands,
      datasets: [{
        data           : shares,
        backgroundColor: colors.map(c => c + '28'),
        borderColor    : colors,
        borderWidth    : 2,
        borderRadius   : 4,
        borderSkipped  : false,
      }],
    },
    options: {
      responsive         : true,
      maintainAspectRatio: false,
      indexAxis          : 'y',
      plugins            : {
        legend : { display: false },
        tooltip: {
          ...tooltip,
          callbacks: { label: ctx => ` ${ctx.parsed.x}% share of voice` },
        },
      },
      scales: {
        x: { grid: gridX, border: noBorder, ticks: { callback: v => v + '%' } },
        y: { grid: { display: false }, border: noBorder },
      },
    },
  });

  // ── Sentiment Radar ──────────────────────────────
  destroyChart('sentimentChart');
  const sentEl = document.getElementById('sentimentChart');
  if (!sentEl) return;

  charts['sentimentChart'] = new Chart(sentEl, {
    type: 'radar',
    data: {
      labels  : ['Brand Love', 'Content', 'Support', 'Innovation', 'Value', 'Trust'],
      datasets: [
        {
          label          : 'Your Brand',
          data           : [85, 78, 90, 82, 74, 88],
          borderColor    : '#00d4ff',
          backgroundColor: 'rgba(0, 212, 255, 0.10)',
          borderWidth    : 2,
          pointBackgroundColor: '#00d4ff',
          pointRadius    : 3,
        },
        {
          label          : 'HubSpot',
          data           : [72, 85, 68, 90, 62, 80],
          borderColor    : '#ff7a59',
          backgroundColor: 'rgba(255, 122, 89, 0.07)',
          borderWidth    : 2,
          pointBackgroundColor: '#ff7a59',
          pointRadius    : 3,
        },
      ],
    },
    options: {
      responsive         : true,
      maintainAspectRatio: false,
      plugins: {
        legend : { position: 'bottom', labels: { font: { size: 10 }, padding: 12, boxWidth: 10 } },
        tooltip,
      },
      scales: {
        r: {
          min        : 40,
          max        : 100,
          ticks      : { display: false, stepSize: 20 },
          grid       : { color: 'rgba(0, 212, 255, 0.10)' },
          angleLines : { color: 'rgba(0, 212, 255, 0.08)' },
          pointLabels: { font: { size: 10 }, color: '#7f94b8' },
        },
      },
    },
  });
}

// ══════════════════════════════════════════════════════
// SOCIAL ANALYTICS CHARTS
// ══════════════════════════════════════════════════════
function initSocial() {
  const growEl = document.getElementById('growthChart');
  if (!growEl) return;
  destroyChart('growthChart');

  const weeks = ['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10','W11','W12'];

  charts['growthChart'] = new Chart(growEl, {
    type: 'line',
    data: {
      labels  : weeks,
      datasets: [
        { label: 'Instagram', data: [148000,149200,150400,151000,151800,152500,153200,154100,155000,155600,156100,156800], borderColor: '#dc2743', tension: 0.4, pointRadius: 2, borderWidth: 2 },
        { label: 'Twitter/X', data: [80200,80800,81400,82000,82400,82900,83300,83600,83900,84100,84200,84200],            borderColor: '#00d4ff', tension: 0.4, pointRadius: 2, borderWidth: 2 },
        { label: 'LinkedIn',  data: [39200,39500,40000,40300,40600,40800,41000,41200,41400,41700,41900,42100],            borderColor: '#0077b5', tension: 0.4, pointRadius: 2, borderWidth: 2 },
        { label: 'TikTok',    data: [22000,23100,24000,24800,25400,26000,26500,27000,27500,27900,28300,28700],            borderColor: '#10b981', tension: 0.4, pointRadius: 2, borderWidth: 2 },
      ],
    },
    options: {
      responsive         : true,
      maintainAspectRatio: false,
      plugins: {
        legend : { position: 'bottom', labels: { font: { size: 10 }, padding: 14, boxWidth: 10 } },
        tooltip,
      },
      scales: {
        x: { grid: gridX, border: noBorder },
        y: {
          grid  : gridY,
          border: noBorder,
          ticks : { callback: v => (v / 1000).toFixed(0) + 'K', maxTicksLimit: 5 },
        },
      },
    },
  });

  // ── Engagement Bar ───────────────────────────────
  destroyChart('engagementChart');
  const engEl = document.getElementById('engagementChart');
  if (!engEl) return;

  charts['engagementChart'] = new Chart(engEl, {
    type: 'bar',
    data: {
      labels  : ['Twitter/X', 'Instagram', 'LinkedIn', 'TikTok'],
      datasets: [{
        label          : 'Engagement %',
        data           : [4.8, 8.2, 6.4, 12.4],
        backgroundColor: ['rgba(0,212,255,0.2)','rgba(220,39,67,0.2)','rgba(0,119,181,0.2)','rgba(16,185,129,0.2)'],
        borderColor    : ['#00d4ff', '#dc2743', '#0077b5', '#10b981'],
        borderWidth    : 2,
        borderRadius   : 5,
        borderSkipped  : false,
      }],
    },
    options: {
      responsive         : true,
      maintainAspectRatio: false,
      plugins: {
        legend : { display: false },
        tooltip: { ...tooltip, callbacks: { label: ctx => ` ${ctx.parsed.y}% engagement rate` } },
      },
      scales: {
        x: { grid: { display: false }, border: noBorder },
        y: {
          grid  : gridY,
          border: noBorder,
          ticks : { callback: v => v + '%', maxTicksLimit: 5 },
        },
      },
    },
  });
}

// ══════════════════════════════════════════════════════
// AI INSIGHTS CHARTS
// ══════════════════════════════════════════════════════
function initInsights() {
  const predEl = document.getElementById('predictionChart');
  if (!predEl) return;
  destroyChart('predictionChart');

  const dayLabels = ['Jun 1','Jun 4','Jun 7','Jun 10','Jun 13','Jun 16','Jun 19','Jun 22','Jun 25','Jun 28'];
  const cutoff    = 4; // first 4 are "actual"

  const allValues = [18200, 19400, 18800, 21200, 22400, 23100, 21800, 22900, 24200, 25800];
  const actual    = allValues.map((v, i) => (i < cutoff ? v : null));
  const predicted = allValues.map((v, i) => (i >= cutoff - 1 ? v : null));

  charts['predictionChart'] = new Chart(predEl, {
    type: 'line',
    data: {
      labels  : dayLabels,
      datasets: [
        {
          label              : 'Actual',
          data               : actual,
          borderColor        : '#00d4ff',
          backgroundColor    : createGradient(predEl, '#00d4ff', 0.15, 0),
          fill               : true,
          tension            : 0.42,
          pointRadius        : 4,
          borderWidth        : 2,
        },
        {
          label              : 'AI Forecast',
          data               : predicted,
          borderColor        : '#f59e0b',
          backgroundColor    : 'transparent',
          borderDash         : [6, 4],
          fill               : false,
          tension            : 0.42,
          pointRadius        : 3,
          pointStyle         : 'rectRot',
          pointBackgroundColor: '#f59e0b',
          borderWidth        : 2,
        },
      ],
    },
    options: {
      responsive         : true,
      maintainAspectRatio: false,
      interaction        : { mode: 'index', intersect: false },
      plugins: {
        legend : { position: 'bottom', labels: { font: { size: 10 }, padding: 14, boxWidth: 10 } },
        tooltip,
      },
      scales: {
        x: { grid: gridX, border: noBorder },
        y: {
          grid  : gridY,
          border: noBorder,
          ticks : { maxTicksLimit: 5 },
        },
      },
    },
  });
}

// ══════════════════════════════════════════════════════
// CAMPAIGNS CHARTS
// ══════════════════════════════════════════════════════
function initCampaigns() {
  const roiEl = document.getElementById('roiChart');
  if (!roiEl) return;
  destroyChart('roiChart');

  const campNames = ['Q2 Product\nLaunch', 'Spring\nContent', 'B2B\nLead Gen', 'Influencer\nQ3 (Est.)'];

  charts['roiChart'] = new Chart(roiEl, {
    type: 'bar',
    data: {
      labels  : campNames,
      datasets: [
        {
          label          : 'Budget ($K)',
          data           : [48, 12, 32, 22],
          backgroundColor: 'rgba(139, 92, 246, 0.25)',
          borderColor    : '#8b5cf6',
          borderWidth    : 2,
          borderRadius   : 4,
        },
        {
          label          : 'Revenue ($K)',
          data           : [128.4, 41.2, 89.6, 48.4],
          backgroundColor: 'rgba(0, 212, 255, 0.18)',
          borderColor    : '#00d4ff',
          borderWidth    : 2,
          borderRadius   : 4,
        },
      ],
    },
    options: {
      responsive         : true,
      maintainAspectRatio: false,
      plugins: {
        legend : { position: 'bottom', labels: { font: { size: 10 }, padding: 14, boxWidth: 10 } },
        tooltip: { ...tooltip, callbacks: { label: ctx => ` $${ctx.parsed.y}K — ${ctx.dataset.label}` } },
      },
      scales: {
        x: { grid: { display: false }, border: noBorder },
        y: {
          grid  : gridY,
          border: noBorder,
          ticks : { callback: v => '$' + v + 'K', maxTicksLimit: 5 },
        },
      },
    },
  });
}

// ══════════════════════════════════════════════════════
// UTILITIES
// ══════════════════════════════════════════════════════

/**
 * Creates a top-to-bottom canvas gradient for chart area fills.
 * @param {HTMLCanvasElement} canvasEl
 * @param {string} color  - hex color string
 * @param {number} alphaTop
 * @param {number} alphaBottom
 */
function createGradient(canvasEl, color, alphaTop, alphaBottom) {
  const ctx = canvasEl.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 0, canvasEl.height || 200);

  // Parse hex to rgb
  const hex = color.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  gradient.addColorStop(0,   `rgba(${r},${g},${b},${alphaTop})`);
  gradient.addColorStop(1,   `rgba(${r},${g},${b},${alphaBottom})`);
  return gradient;
}

/**
 * Animates KPI progress bars from 0 to their target width.
 */
function animateKPIBars() {
  document.querySelectorAll('.kpi-fill').forEach(bar => {
    const target = bar.style.width;
    bar.style.width = '0%';
    bar.style.transition = 'none';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bar.style.transition = 'width 1.1s cubic-bezier(.4,0,.2,1)';
        bar.style.width = target;
      });
    });
  });
}

// ══════════════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  // Boot dashboard
  initDashboard();
  animateKPIBars();

  // Simulate a live "last updated" ticker in the topbar date
  const dateEl = document.querySelector('.topbar-date');
  if (dateEl) {
    const base = dateEl.textContent.trim();
    setInterval(() => {
      const now = new Date();
      const h   = String(now.getHours()).padStart(2, '0');
      const m   = String(now.getMinutes()).padStart(2, '0');
      const s   = String(now.getSeconds()).padStart(2, '0');
      dateEl.lastChild.textContent = ` Jun 4, 2025 · ${h}:${m}:${s}`;
    }, 1000);
  }
});
