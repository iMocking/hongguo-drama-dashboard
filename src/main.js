/* =================================================================
 * 红果短剧数据驾驶舱 · 优化版 - 入口
 * ================================================================= */

// --- 样式（按顺序加载：变量 → Tailwind → 布局/组件/动画/响应式）---
import './styles/theme.css';
import './styles/main.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/animations.css';
import './styles/responsive.css';

// --- 图表 ---
import { initThemesChart,  getThemesChart   } from './scripts/charts/themes-chart.js';
import { initHeatChart,   getHeatChart     } from './scripts/charts/heat-chart.js';
import { switchHeatRange                   } from './scripts/charts/heat-chart.js';
import { initStylesChart, getStylesChart   } from './scripts/charts/styles-chart.js';
import { initChinaMapChart, getChinaMapChart } from './scripts/charts/china-map-chart.js';
import { switchMapMode, highlightProvince, provinceOfCity, renderMapLegend } from './scripts/charts/china-map-chart.js';
import { initPortraitChart, getPortraitChart } from './scripts/charts/portrait-chart.js';

// --- 交互 ---
import { startClock }      from './scripts/interactions/datetime.js';
import { initCountUpAll, refreshHeaderKPI } from './scripts/interactions/count-up.js';
import { renderFeed, pushFeedItem } from './scripts/interactions/feed.js';
import { renderRankList, onRankSelect } from './scripts/interactions/rank-list.js';
import { registerTabGroup } from './scripts/interactions/tabs.js';
import { initDrawer, showDramaDetail, closeDrawer } from './scripts/interactions/drawer.js';
import { showToast }      from './scripts/interactions/toast.js';

// --- 第三方 ---
import { createIcons, icons } from 'lucide';

const charts = {};

// 暴露给 drawer / toast 模块用于局部重新初始化图标
window.hgRefreshIcons = (root) => createIcons({ icons, root });

// 启动：等所有资源（含 CSS）加载完，避免 ECharts 0 高度告警
if (document.readyState === 'complete') {
  bootstrap();
} else {
  window.addEventListener('load', bootstrap);
}

function bootstrap() {
  // 初始化 Lucide 图标
  refreshIcons();

  // 时钟
  startClock();

  // KPI 计数动画
  initCountUpAll();

  // 排行榜
  const rankListEl = document.getElementById('rank-list');
  renderRankList(rankListEl, 'heat');

  // 排行榜点击 -> 抽屉
  onRankSelect((drama) => {
    showDramaDetail(drama);
  });

  // 抽屉
  initDrawer();

  // 实时动态
  const feedTrack = document.getElementById('feed-track');
  renderFeed(feedTrack, 8);

  // 图表：load 后再下一帧 init，确保布局已稳定
  requestAnimationFrame(() => {
    charts.themes   = initThemesChart(document.getElementById('themes-chart'));
    charts.heat     = initHeatChart(document.getElementById('heat-chart'));
    charts.styles   = initStylesChart(document.getElementById('styles-chart'));
    charts.chinaMap = initChinaMapChart(document.getElementById('china-map-chart'));
    charts.portrait = initPortraitChart(document.getElementById('portrait-chart'));
    // 立即 resize 一次确保尺寸正确（chinaMap 是异步的，单独 resize）
    requestAnimationFrame(() => {
      Object.values(charts).forEach((c) => c && c.then ? c.then((inst) => inst && inst.resize()) : c && c.resize && c.resize());
    });
  });

  // 中国地图图例
  renderMapLegend(document.getElementById('map-legend'));

  // ===== Tabs =====
  registerTabGroup('heat-range', (val) => {
    switchHeatRange(val);
    showToast(`已切换到「${labelOfRange(val)}」数据`, 'info');
  });

  registerTabGroup('map-mode', (val) => {
    switchMapMode(val);
    showToast(val === 'heat' ? '已切换至省级热力图' : '已切换至城市分布视图', 'info');
  });

  registerTabGroup('rank-sort', (val) => {
    renderRankList(rankListEl, val);
    refreshIcons();
    showToast(`榜单已按${val === 'heat' ? '热度' : '播放量'}重排`, 'success');
  });

  // ===== 城市 KPI -> 地图省份高亮 =====
  document.querySelectorAll('.hg-city-kpi').forEach((btn) => {
    btn.addEventListener('click', () => {
      const city = btn.dataset.city;
      const value = btn.dataset.cityValue;
      document.querySelectorAll('.hg-city-kpi').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const province = provinceOfCity(city);
      if (province) highlightProvince(province);
      showToast(`${city}用户数：${value}万`, 'info');
    });
  });

  // ===== 刷新 KPI 按钮 =====
  const refreshBtn = document.getElementById('refresh-kpi-btn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      refreshBtn.classList.add('is-spinning');
      refreshHeaderKPI();
      // 实时动态推一条
      pushFeedItem(document.getElementById('feed-track'));
      showToast('数据已刷新', 'success');
      setTimeout(() => refreshBtn.classList.remove('is-spinning'), 1000);
    });
  }

  // ===== 移动端菜单：滚动到主区顶部 =====
  const menuBtn = document.getElementById('mobile-menu-btn');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const main = document.getElementById('main-grid');
      if (main) main.scrollTo({ top: 0, behavior: 'smooth' });
      showToast('已回到顶部', 'info', 1200);
    });
  }

  // ===== 窗口自适应：图表 resize =====
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      Object.values(charts).forEach((c) => c && c.resize());
    }, 120);
  });

  // ===== 自动刷新：每 30s 更新一次 KPI =====
  setInterval(() => {
    refreshHeaderKPI();
  }, 30000);

  // ===== 鼠标移出 main-grid 时清除 city 高亮 =====
  document.getElementById('main-grid').addEventListener('mouseleave', () => {
    document.querySelectorAll('.hg-city-kpi').forEach((b) => b.classList.remove('is-active'));
  });
}

function refreshIcons(root) {
  createIcons({ icons, root });
}

function labelOfRange(val) {
  return { '7d': '近 7 天', '30d': '近 30 天', season: '本季度' }[val] || val;
}
