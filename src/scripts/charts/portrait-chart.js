/* =================================================================
 * 用户画像 - 双饼图（性别 + 年龄）
 * ================================================================= */
import * as echarts from 'echarts';
import { tokens, goldenTooltip } from '../theme.js';
import { portraitData } from '../../data/mock-data.js';

let chart;

export function initPortraitChart(dom) {
  chart = echarts.init(dom);
  chart.setOption(buildOption());
  return chart;
}

export function getPortraitChart() { return chart; }

function buildOption() {
  return {
    backgroundColor: 'transparent',
    tooltip: Object.assign({ trigger: 'item' }, goldenTooltip),
    series: [
      {
        name: '性别分布',
        type: 'pie',
        radius: ['28%', '44%'],
        center: ['28%', '55%'],
        label: { show: true, color: tokens.ink2, fontSize: 10, formatter: '{b}\n{d}%' },
        data: [
          { value: portraitData.gender[0].value, name: '女性', itemStyle: { color: tokens.primaryLight } },
          { value: portraitData.gender[1].value, name: '男性', itemStyle: { color: tokens.info } }
        ]
      },
      {
        name: '年龄分布',
        type: 'pie',
        radius: ['28%', '44%'],
        center: ['72%', '55%'],
        label: { show: true, color: tokens.ink2, fontSize: 10, formatter: '{b}\n{d}%' },
        data: [
          { value: portraitData.age[0].value, name: '18-24', itemStyle: { color: tokens.primary } },
          { value: portraitData.age[1].value, name: '25-34', itemStyle: { color: tokens.ring } },
          { value: portraitData.age[2].value, name: '35-44', itemStyle: { color: tokens.success } },
          { value: portraitData.age[3].value, name: '45+',   itemStyle: { color: tokens.warning } }
        ]
      }
    ]
  };
}
