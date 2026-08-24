/* =================================================================
 * 中国地区用户分布热力图
 * - 异步加载 Aliyun 中国省级 GeoJSON
 * - 双模式：省级热力（heat）/ 城市分布（cities）
 * - highlightProvince(name) 供外部联动
 * ================================================================= */
import * as echarts from 'echarts';
import { tokens, goldenTooltip } from '../theme.js';
import {
  chinaProvinceData, cityGeoData, cityToProvince, CHINA_GEOJSON_URL
} from '../../data/mock-data.js';

let chart = null;
let mapReady = false;
let currentMode = 'heat';
let highlightName = null;

const MAP_NAME = 'china';

/** 初始化：返回 ECharts 实例，异步加载地图 */
export async function initChinaMapChart(dom) {
  chart = echarts.init(dom);
  chart.showLoading('default', {
    text: '正在加载中国地图...',
    color: tokens.primaryLight,
    textColor: tokens.ink2,
    maskColor: tokens.bg,
    zlevel: 0
  });
  // 先渲染空 option，让容器拿到尺寸
  chart.setOption({ backgroundColor: 'transparent' });

  try {
    const geoJson = await fetchGeoJson();
    echarts.registerMap(MAP_NAME, geoJson);
    mapReady = true;
    chart.hideLoading();
    chart.setOption(buildOption(currentMode));
  } catch (err) {
    chart.hideLoading();
    chart.setOption(buildErrorOption(err));
    console.error('[china-map] 加载地图失败：', err);
  }

  return chart;
}

export function getChinaMapChart() { return chart; }

/** 切换 heat / cities 模式 */
export function switchMapMode(mode) {
  if (mode === currentMode || !chart || !mapReady) return;
  currentMode = mode;
  chart.setOption(buildOption(mode), { notMerge: true });
}

/** 高亮省份（来自城市 KPI 联动） */
export function highlightProvince(provinceName) {
  if (!chart || !mapReady) return;
  // 先还原
  if (highlightName) {
    chart.dispatchAction({ type: 'downplay', name: highlightName, seriesIndex: 0 });
  }
  highlightName = provinceName;
  if (provinceName) {
    chart.dispatchAction({ type: 'highlight', name: provinceName, seriesIndex: 0 });
    chart.dispatchAction({ type: 'showTip', name: provinceName, seriesIndex: 0 });
  }
}

/** 渲染图例 */
export function renderMapLegend(container) {
  if (!container) return;
  const items = [
    { label: '低密度', color: tokens.primaryDark },
    { label: '中密度', color: tokens.primary },
    { label: '高密度', color: tokens.primaryLight }
  ];
  container.innerHTML = items.map(it =>
    `<span style="display:inline-flex;align-items:center;gap:6px;font-size:11px;color:${tokens.ink2};">
      <span style="display:inline-block;width:14px;height:8px;border-radius:2px;background:${it.color};box-shadow:0 0 8px ${it.color};"></span>${it.label}
    </span>`
  ).join('');
}

/* -------- 异步加载 GeoJSON -------- */
async function fetchGeoJson() {
  // 1) 优先走 fetch
  if (typeof fetch === 'function') {
    const resp = await fetch(CHINA_GEOJSON_URL, { mode: 'cors' });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  }
  // 2) 退路：动态 script（极少触发）
  throw new Error('当前环境不支持 fetch');
}

/* -------- 构建 Option -------- */
function buildOption(mode) {
  return mode === 'cities' ? buildCitiesOption() : buildHeatOption();
}

/** 省级热力图 */
function buildHeatOption() {
  return {
    backgroundColor: 'transparent',
    tooltip: Object.assign({
      trigger: 'item',
      formatter: (p) => {
        const v = p.value;
        if (!v || v === '-') return `${p.name}<br/>暂无数据`;
        return `${p.name}<br/>用户数：${v}万`;
      }
    }, goldenTooltip),
    visualMap: {
      type: 'continuous',
      min: 0,
      max: 4000,
      left: 10,
      bottom: 10,
      calculable: true,
      itemWidth: 10,
      itemHeight: 80,
      text: ['高', '低'],
      textStyle: { color: tokens.ink2, fontSize: 10 },
      inRange: {
        color: [
          '#1a1814', '#3d2818', '#6b4520',
          '#9a6d2e', '#c9913f', '#e3b668'
        ]
      },
      seriesIndex: 0
    },
    geo: {
      map: MAP_NAME,
      roam: true,
      layoutCenter: ['50%', '50%'],
      layoutSize: '115%',
      scaleLimit: { min: 0.8, max: 5 },
      label: { show: false },
      itemStyle: {
        areaColor: tokens.surface2,
        borderColor: tokens.border
      },
      emphasis: {
        label: { show: true, color: tokens.ink, fontSize: 11, fontWeight: 600 },
        itemStyle: {
          areaColor: tokens.primaryDark,
          borderColor: tokens.primaryLight,
          borderWidth: 1.5,
          shadowColor: tokens.primary,
          shadowBlur: 16
        }
      }
    },
    series: [{
      name: '省级用户数',
      type: 'map',
      map: MAP_NAME,
      geoIndex: 0,
      data: chinaProvinceData.map((d) => ({
        name: d.name,
        value: d.value,
        itemStyle: {
          borderColor: tokens.border,
          borderWidth: 0.6
        }
      })),
      emphasis: {
        label: { show: true, color: tokens.primaryForeground, fontSize: 12, fontWeight: 700 },
        itemStyle: {
          areaColor: tokens.primary,
          borderColor: tokens.primaryLight,
          borderWidth: 1.5,
          shadowColor: tokens.primary,
          shadowBlur: 20
        }
      },
      select: {
        label: { show: true, color: tokens.primaryForeground, fontWeight: 700 },
        itemStyle: {
          areaColor: tokens.primary,
          borderColor: tokens.primaryLight,
          borderWidth: 2,
          shadowBlur: 24
        }
      },
      selectedMode: 'single'
    }]
  };
}

/** 城市分布散点 */
function buildCitiesOption() {
  return {
    backgroundColor: 'transparent',
    tooltip: Object.assign({
      trigger: 'item',
      formatter: (p) => `${p.name}<br/>用户数：${p.value}万`
    }, goldenTooltip),
    visualMap: {
      type: 'continuous',
      min: 0,
      max: 3000,
      left: 10,
      bottom: 10,
      calculable: true,
      itemWidth: 10,
      itemHeight: 80,
      text: ['高', '低'],
      textStyle: { color: tokens.ink2, fontSize: 10 },
      inRange: {
        color: ['#9a6d2e', '#c9913f', '#e3b668']
      },
      seriesIndex: 1
    },
    geo: {
      map: MAP_NAME,
      roam: true,
      layoutCenter: ['50%', '50%'],
      layoutSize: '115%',
      scaleLimit: { min: 0.8, max: 5 },
      label: { show: false },
      itemStyle: {
        areaColor: tokens.surface2,
        borderColor: tokens.border,
        borderWidth: 0.6
      },
      emphasis: {
        label: { show: true, color: tokens.ink2, fontSize: 10 },
        itemStyle: {
          areaColor: tokens.muted,
          borderColor: tokens.primaryDark
        }
      }
    },
    series: [{
      name: '省级底图',
      type: 'map',
      map: MAP_NAME,
      geoIndex: 0,
      data: chinaProvinceData.map((d) => ({ name: d.name, value: d.value })),
      silent: true
    }, {
      name: '城市用户',
      type: 'effectScatter',
      coordinateSystem: 'geo',
      data: cityGeoData.map((c) => ({
        name: c.name,
        value: c.value,
        coord: c.coord
      })),
      symbolSize: (val) => Math.sqrt(val) * 0.85 + 6,
      rippleEffect: { brushType: 'stroke', scale: 3, period: 4 },
      showEffectOn: 'render',
      itemStyle: {
        color: tokens.primaryLight,
        shadowColor: tokens.primary,
        shadowBlur: 12,
        borderColor: tokens.bg,
        borderWidth: 1.5
      },
      label: {
        show: true,
        position: 'right',
        color: tokens.ink,
        fontSize: 11,
        fontWeight: 600,
        formatter: '{b}',
        textBorderColor: tokens.bg,
        textBorderWidth: 2
      },
      emphasis: {
        scale: 1.4,
        label: { fontSize: 13, color: tokens.primaryLight, fontWeight: 700 }
      },
      zlevel: 2
    }]
  };
}

/** 错误回退：仅显示文字提示 */
function buildErrorOption(err) {
  return {
    backgroundColor: 'transparent',
    title: {
      text: '地图加载失败',
      subtext: '请检查网络连接后刷新',
      left: 'center',
      top: 'center',
      textStyle: { color: tokens.ink2, fontSize: 16 },
      subtextStyle: { color: tokens.ink3, fontSize: 12 }
    }
  };
}

/** 通过城市名找到省份（供外部直接调用，避免重复映射） */
export function provinceOfCity(cityName) {
  return cityToProvince[cityName] || null;
}
