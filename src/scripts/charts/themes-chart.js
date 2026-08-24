/* =================================================================
 * 题材分布 - 环形饼图
 * ================================================================= */
import * as echarts from 'echarts';
import { tokens, goldenTooltip } from '../theme.js';
import { themesData } from '../../data/mock-data.js';

let chart;

export function initThemesChart(dom) {
  chart = echarts.init(dom);
  chart.setOption(buildOption());
  return chart;
}

export function getThemesChart() { return chart; }

function buildOption() {
  return {
    backgroundColor: 'transparent',
    color: tokens.palette,
    tooltip: Object.assign(
      { trigger: 'item', formatter: '{b}: {c}%' },
      goldenTooltip
    ),
    legend: { show: false },
    series: [{
      type: 'pie',
      radius: ['42%', '68%'],
      center: ['50%', '55%'],
      avoidLabelOverlap: true,
      itemStyle: { borderColor: tokens.bg, borderWidth: 2 },
      label: { color: tokens.ink2, fontSize: 11 },
      labelLine: { lineStyle: { color: tokens.ink3 } },
      animationType: 'scale',
      animationEasing: 'elasticOut',
      animationDelay: (idx) => idx * 80,
      data: themesData
    }]
  };
}
