/* =================================================================
 * 热度趋势 - 面积折线图（支持 7d / 30d / 季度 切换）
 * ================================================================= */
import * as echarts from 'echarts';
import { tokens, hexToRgba, goldenTooltip } from '../theme.js';
import { heatTrend } from '../../data/mock-data.js';

let chart;
let currentRange = '7d';

export function initHeatChart(dom) {
  chart = echarts.init(dom);
  chart.setOption(buildOption(currentRange));
  return chart;
}

export function getHeatChart() { return chart; }

export function switchHeatRange(range) {
  currentRange = range;
  if (!chart) return;
  const dataset = heatTrend[range];
  chart.setOption({
    xAxis: { data: dataset.categories },
    series: [{
      data: dataset.values,
      animationDuration: 1200,
      animationEasing: 'cubicOut'
    }]
  });
}

function buildOption(range) {
  const dataset = heatTrend[range] || heatTrend['7d'];
  return {
    backgroundColor: 'transparent',
    tooltip: Object.assign({ trigger: 'axis' }, goldenTooltip),
    grid: { top: 24, left: 38, right: 14, bottom: 22 },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: dataset.categories,
      axisLine: { lineStyle: { color: tokens.border } },
      axisLabel: { color: tokens.ink2, fontSize: 10 },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: tokens.border, type: 'dashed' } },
      axisLabel: { color: tokens.ink2, fontSize: 10 }
    },
    series: [{
      data: dataset.values,
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 6,
      lineStyle: { width: 2, color: tokens.primaryLight },
      itemStyle: { color: tokens.primaryLight, borderColor: tokens.bg, borderWidth: 1 },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: hexToRgba(tokens.primaryLight, 0.35) },
          { offset: 1, color: hexToRgba(tokens.primary, 0.02) }
        ])
      },
      animationDuration: 1800,
      animationEasing: 'cubicOut'
    }]
  };
}
