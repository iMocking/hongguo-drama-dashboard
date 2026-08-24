/* =================================================================
 * 风格指标 - 水平柱状图
 * ================================================================= */
import * as echarts from 'echarts';
import { tokens, goldenTooltip } from '../theme.js';
import { stylesData } from '../../data/mock-data.js';

let chart;

export function initStylesChart(dom) {
  chart = echarts.init(dom);
  chart.setOption(buildOption());
  return chart;
}

export function getStylesChart() { return chart; }

function buildOption() {
  return {
    backgroundColor: 'transparent',
    tooltip: Object.assign(
      { trigger: 'axis', axisPointer: { type: 'shadow' } },
      goldenTooltip
    ),
    grid: { top: 10, left: 54, right: 24, bottom: 10 },
    xAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: tokens.border, type: 'dashed' } },
      axisLabel: { show: false }
    },
    yAxis: {
      type: 'category',
      data: stylesData.categories,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: tokens.ink2, fontSize: 11 }
    },
    series: [{
      type: 'bar',
      barWidth: 12,
      data: stylesData.values,
      itemStyle: {
        borderRadius: [0, 6, 6, 0],
        color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
          { offset: 0, color: tokens.primaryDark },
          { offset: 1, color: tokens.primaryLight }
        ])
      },
      label: {
        show: true,
        position: 'right',
        color: tokens.ink,
        fontSize: 11,
        formatter: '{c}'
      },
      animationDuration: 1400,
      animationEasing: 'cubicOut',
      animationDelay: (idx) => idx * 120
    }]
  };
}
