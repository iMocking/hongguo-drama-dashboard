/* =================================================================
 * 城市地铁图 - ECharts 关系图 + Top5 脉冲光环
 * 支持：graph / heat 两种模式；外部 highlightCity
 * ================================================================= */
import * as echarts from 'echarts';
import { tokens, goldenTooltip } from '../theme.js';
import {
  metroCategories, metroNodes, metroEdges, metroHeatData
} from '../../data/mock-data.js';

const TOP_5 = ['北京', '上海', '广州', '深圳', '成都'];
const LINE_COLORS = [
  tokens.primaryLight,
  tokens.primary,
  tokens.ring,
  tokens.mutedFg,
  tokens.info
];

let chart;
let pulseFrame = 0;
let pulseRAF = null;
let currentMode = 'graph';
let highlightName = null;

export function initMetroChart(dom) {
  chart = echarts.init(dom);
  chart.setOption(buildGraphOption());
  startPulse();
  return chart;
}

export function getMetroChart() { return chart; }

/** 切换 graph / heat 模式 */
export function switchMetroMode(mode) {
  if (mode === currentMode) return;
  currentMode = mode;
  stopPulse();
  if (mode === 'heat') {
    chart.setOption(buildHeatOption(), { notMerge: true });
  } else {
    chart.setOption(buildGraphOption(), { notMerge: true });
    startPulse();
  }
}

/** 高亮某城市（来自外部点击） */
export function highlightCity(name) {
  if (!chart) return;
  if (highlightName) {
    chart.dispatchAction({ type: 'downplay', name: highlightName });
  }
  highlightName = name;
  if (name) {
    chart.dispatchAction({ type: 'highlight', name });
    chart.dispatchAction({ type: 'showTip', name });
  }
}

/* -------- Graph 模式 -------- */
function buildGraphOption() {
  return {
    backgroundColor: 'transparent',
    tooltip: Object.assign({
      formatter: (params) => {
        if (params.dataType === 'node') return `${params.name}<br/>用户数：${params.value}万`;
        return `${params.data.source} — ${params.data.target}`;
      }
    }, goldenTooltip),
    legend: {
      data: metroCategories.map((c) => c.name),
      textStyle: { color: tokens.ink2, fontSize: 10 },
      bottom: 4,
      itemWidth: 14,
      itemHeight: 8
    },
    series: [
      {
        type: 'graph',
        layout: 'none',
        roam: true,
        symbolSize: (val) => Math.sqrt(val) * 0.9 + 10,
        label: { show: true, color: tokens.ink, fontSize: 10, fontWeight: 600 },
        edgeSymbol: ['none', 'none'],
        data: metroNodes.map((n) => buildNode(n)),
        links: metroEdges.map((e) => buildLink(e)),
        categories: metroCategories.map((c, i) => ({
          name: c.name,
          itemStyle: { color: LINE_COLORS[i] }
        })),
        lineStyle: { color: 'source', curveness: 0.1 },
        emphasis: {
          focus: 'adjacency',
          lineStyle: { width: 3, opacity: 1 },
          itemStyle: { shadowBlur: 20 }
        }
      },
      {
        type: 'graph',
        layout: 'none',
        roam: false,
        silent: true,
        z: -1,
        data: metroNodes
          .filter((n) => TOP_5.includes(n.name))
          .map((n) => buildHalo(n)),
        categories: metroCategories.map((c, i) => ({
          name: c.name,
          itemStyle: { color: LINE_COLORS[i] }
        }))
      }
    ]
  };
}

function buildNode(n) {
  const isTop5 = TOP_5.includes(n.name);
  const color = LINE_COLORS[n.category];
  return {
    name: n.name,
    value: n.value,
    x: n.x,
    y: n.y,
    category: n.category,
    itemStyle: {
      color,
      borderColor: tokens.bg,
      borderWidth: 2,
      shadowColor: color,
      shadowBlur: isTop5 ? 24 : 14
    },
    label: {
      color: isTop5 ? tokens.primaryLight : tokens.ink,
      fontSize: isTop5 ? 12 : 10,
      fontWeight: isTop5 ? 700 : 600,
      textBorderColor: tokens.bg,
      textBorderWidth: 2
    }
  };
}

function buildLink(e) {
  return {
    source: e.source,
    target: e.target,
    lineStyle: {
      color: LINE_COLORS[e.category],
      width: 2,
      curveness: 0.1,
      opacity: 0.6,
      type: [5, 5]
    }
  };
}

function buildHalo(n) {
  return {
    name: n.name + '_halo',
    value: n.value,
    x: n.x,
    y: n.y,
    category: n.category,
    symbolSize: Math.sqrt(n.value) * 0.9 + 10 + 28,
    itemStyle: {
      color: 'transparent',
      borderColor: LINE_COLORS[n.category],
      borderWidth: 1,
      shadowColor: LINE_COLORS[n.category],
      shadowBlur: 10,
      opacity: 0.35
    },
    label: { show: false },
    tooltip: { show: false }
  };
}

/** Top5 脉冲光环动画 */
function startPulse() {
  stopPulse();
  const baseHalos = chart.getOption().series[1].data;
  const tick = () => {
    pulseFrame++;
    const wave = Math.sin(pulseFrame * 0.06);
    const scale = 1 + wave * 0.06;
    const nextHalos = baseHalos.map((h) => ({
      ...h,
      symbolSize: (Math.sqrt(h.value) * 0.9 + 10 + 28) * scale,
      itemStyle: {
        ...h.itemStyle,
        opacity: 0.25 + wave * 0.12
      }
    }));
    chart.setOption({ series: [{}, { data: nextHalos }] });
    pulseRAF = requestAnimationFrame(tick);
  };
  pulseRAF = requestAnimationFrame(tick);
}

function stopPulse() {
  if (pulseRAF) {
    cancelAnimationFrame(pulseRAF);
    pulseRAF = null;
  }
}

/* -------- Heat 模式 -------- */
function buildHeatOption() {
  return {
    backgroundColor: 'transparent',
    tooltip: Object.assign({
      formatter: (p) => `${p.data[2]}万 用户数<br/>城市热度`
    }, goldenTooltip),
    grid: { top: 10, left: 40, right: 20, bottom: 40 },
    xAxis: {
      type: 'value',
      min: 0, max: 100,
      axisLabel: { show: false },
      splitLine: { show: false }
    },
    yAxis: {
      type: 'value', min: 0, max: 100,
      axisLabel: { show: false },
      splitLine: { show: false }
    },
    visualMap: {
      min: 700, max: 3000,
      calculable: false,
      show: false,
      inRange: { color: [tokens.primaryDark, tokens.primary, tokens.primaryLight] }
    },
    series: [{
      type: 'heatmap',
      data: metroHeatData,
      pointSize: 22,
      blurSize: 28,
      itemStyle: { borderColor: tokens.bg, borderWidth: 1, borderRadius: 4 }
    }]
  };
}

/* -------- 图例渲染 -------- */
export function renderMetroLegend(container) {
  if (!container) return;
  container.innerHTML = '';
  metroCategories.forEach((cat, i) => {
    const item = document.createElement('div');
    item.className = 'hg-legend-item';
    item.style.display = 'inline-flex';
    item.style.alignItems = 'center';
    item.style.gap = '6px';
    item.style.fontSize = '11px';
    item.style.color = tokens.ink2;
    item.innerHTML = `<span style="display:inline-block;width:14px;height:8px;border-radius:2px;background:${LINE_COLORS[i]};box-shadow:0 0 8px ${LINE_COLORS[i]};"></span>${cat.name}`;
    container.appendChild(item);
  });
}
