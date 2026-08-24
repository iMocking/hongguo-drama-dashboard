/* =================================================================
 * 红果短剧驾驶舱 - Mock 数据集
 * ================================================================= */

// ===== 头部 KPI =====
export const headerKpi = {
  totalPlays: 82.6,
  todayAdded: 1247,
  hotSeries: 36,
  cities: 342,
  // 用作刷新时小幅波动的上下限
  jitter: {
    totalPlays: [-1.8, 2.4],
    todayAdded: [40, 120],
    hotSeries: [-2, 3],
    cities: [0, 0]
  }
};

// ===== 城市 KPI（顶部 5 城）=====
export const cityKpiList = [
  { name: '北京', value: 2840, suffix: '万' },
  { name: '上海', value: 2615, suffix: '万' },
  { name: '广州', value: 1980, suffix: '万' },
  { name: '深圳', value: 1905, suffix: '万' },
  { name: '成都', value: 1520, suffix: '万' }
];

// ===== 题材分布 =====
export const themesData = [
  { value: 28.5, name: '甜宠' },
  { value: 22.3, name: '霸总' },
  { value: 14.7, name: '重生' },
  { value: 12.1, name: '古装' },
  { value: 8.9, name: '悬疑' },
  { value: 6.4, name: '家庭' },
  { value: 4.8, name: '逆袭' },
  { value: 2.3, name: '其他' }
];

// ===== 热度趋势 =====
export const heatTrend = {
  '7d': {
    categories: ['08-16', '08-17', '08-18', '08-19', '08-20', '08-21', '08-22'],
    values: [72.4, 75.1, 73.8, 78.6, 81.2, 84.5, 88.3]
  },
  '30d': {
    categories: ['07-24', '07-28', '08-01', '08-05', '08-09', '08-13', '08-17', '08-21'],
    values: [54.2, 58.7, 62.1, 65.8, 70.3, 74.6, 79.1, 87.2]
  },
  season: {
    categories: ['6月', '7月', '8月'],
    values: [62.4, 76.8, 88.3]
  }
};

// ===== 风格指标（水平柱状）=====
export const stylesData = {
  categories: ['励志', '悬疑', '喜剧', '虐恋', '爽剧'],
  values: [48, 62, 75, 83, 94]
};

// ===== 地铁图：城市节点 & 连线 =====
export const metroCategories = [
  { name: '北部线' },
  { name: '东部线' },
  { name: '南部线' },
  { name: '西部线' },
  { name: '中部线' }
];

export const metroNodes = [
  { name: '北京', value: 2840, x: '58%', y: '24%', category: 0 },
  { name: '天津', value: 980, x: '61%', y: '26%', category: 0 },
  { name: '青岛', value: 760, x: '66%', y: '30%', category: 0 },
  { name: '西安', value: 1120, x: '40%', y: '40%', category: 3 },
  { name: '郑州', value: 880, x: '50%', y: '38%', category: 4 },
  { name: '成都', value: 1520, x: '32%', y: '52%', category: 3 },
  { name: '重庆', value: 1180, x: '36%', y: '58%', category: 3 },
  { name: '武汉', value: 1240, x: '48%', y: '52%', category: 4 },
  { name: '长沙', value: 760, x: '50%', y: '60%', category: 4 },
  { name: '南京', value: 1080, x: '62%', y: '40%', category: 1 },
  { name: '杭州', value: 1140, x: '68%', y: '48%', category: 1 },
  { name: '苏州', value: 920, x: '70%', y: '40%', category: 1 },
  { name: '上海', value: 2615, x: '72%', y: '42%', category: 1 },
  { name: '广州', value: 1980, x: '58%', y: '68%', category: 2 },
  { name: '深圳', value: 1905, x: '62%', y: '72%', category: 2 }
];

export const metroEdges = [
  { source: '北京', target: '天津', category: 0 },
  { source: '天津', target: '青岛', category: 0 },
  { source: '北京', target: '西安', category: 0 },
  { source: '北京', target: '郑州', category: 0 },
  { source: '上海', target: '南京', category: 1 },
  { source: '南京', target: '杭州', category: 1 },
  { source: '杭州', target: '苏州', category: 1 },
  { source: '苏州', target: '上海', category: 1 },
  { source: '上海', target: '青岛', category: 1 },
  { source: '广州', target: '深圳', category: 2 },
  { source: '深圳', target: '杭州', category: 2 },
  { source: '广州', target: '长沙', category: 2 },
  { source: '西安', target: '成都', category: 3 },
  { source: '成都', target: '重庆', category: 3 },
  { source: '重庆', target: '西安', category: 3 },
  { source: '郑州', target: '武汉', category: 4 },
  { source: '武汉', target: '长沙', category: 4 },
  { source: '武汉', target: '南京', category: 4 },
  { source: '武汉', target: '重庆', category: 4 },
  { source: '郑州', target: '南京', category: 4 }
];

// 热力图模式数据（按区域网格）
export const metroHeatData = [
  // x, y, value
  [58, 24, 2840], [61, 26, 980], [66, 30, 760],
  [40, 40, 1120], [50, 38, 880], [32, 52, 1520], [36, 58, 1180],
  [48, 52, 1240], [50, 60, 760], [62, 40, 1080], [68, 48, 1140],
  [70, 40, 920], [72, 42, 2615], [58, 68, 1980], [62, 72, 1905]
];

// ===== TOP 热播短剧榜 =====
export const dramaRankList = [
  {
    rank: 1,
    title: '重生之嫡女归来',
    theme: '重生',
    heat: 98.7,
    plays: 8420,
    playsSuffix: '万',
    episodes: 86,
    leadingActor: '苏婉·饰 萧澜音',
    director: '林深',
    duration: '1分32秒/集',
    score: 9.6,
    status: '更新至 86 集',
    desc: '嫡女重生归来，凭一纸旧账，搅动满朝风云。她以柔弱之姿，行雷霆之事，前世所负，今生十倍奉还。'
  },
  {
    rank: 2,
    title: '霸道总裁的小娇妻',
    theme: '霸总',
    heat: 96.2,
    plays: 7980,
    playsSuffix: '万',
    episodes: 72,
    leadingActor: '沈墨·饰 顾昀之',
    director: '江晚',
    duration: '1分45秒/集',
    score: 9.2,
    status: '完结',
    desc: '商界新贵 × 误入豪门的小助理，从契约婚姻到真心相守。每一集甜度都拉满，弹幕尖叫不止。'
  },
  {
    rank: 3,
    title: '古装奇缘：凤临天下',
    theme: '古装',
    heat: 94.5,
    plays: 7610,
    playsSuffix: '万',
    episodes: 60,
    leadingActor: '叶灵·饰 凤朝歌',
    director: '陈砚',
    duration: '2分10秒/集',
    score: 9.0,
    status: '更新至 60 集',
    desc: '乱世出英雌，凤家幺女以谋略安邦定国。服饰考究，剧情跌宕，被誉为今年古装剧黑马。'
  },
  {
    rank: 4,
    title: '悬疑剧场：午夜追踪',
    theme: '悬疑',
    heat: 91.3,
    plays: 6840,
    playsSuffix: '万',
    episodes: 24,
    leadingActor: '周屿·饰 林岸',
    director: '苏白',
    duration: '3分20秒/集',
    score: 8.8,
    status: '完结',
    desc: '刑警林岸在午夜城市中追查连环失踪案，每一集都揭开一层惊人真相，烧脑指数爆表。'
  },
  {
    rank: 5,
    title: '家庭伦理：暖阳之下',
    theme: '家庭',
    heat: 88.9,
    plays: 6210,
    playsSuffix: '万',
    episodes: 48,
    leadingActor: '夏岚·饰 温知夏',
    director: '云栖',
    duration: '2分00秒/集',
    score: 8.6,
    status: '更新至 48 集',
    desc: '三代同堂的温情故事，关于代际理解与家庭重建。治愈系代表作，观众泪点频发。'
  },
  {
    rank: 6,
    title: '逆袭人生：从零开始',
    theme: '逆袭',
    heat: 86.4,
    plays: 5830,
    playsSuffix: '万',
    episodes: 54,
    leadingActor: '陆衡·饰 江北望',
    director: '青末',
    duration: '1分58秒/集',
    score: 8.4,
    status: '更新至 54 集',
    desc: '失意青年从一穷二白到商业大佬的逆袭之路。每一次跌倒都成为下一次起跳的踏板。'
  },
  {
    rank: 7,
    title: '甜宠蜜恋：心动信号',
    theme: '甜宠',
    heat: 83.7,
    plays: 5410,
    playsSuffix: '万',
    episodes: 36,
    leadingActor: '裴锦·饰 苏漾',
    director: '夏栀',
    duration: '1分40秒/集',
    score: 8.2,
    status: '更新至 36 集',
    desc: '电竞女主播 × 退役大神，从心动信号到双向奔赴。全员助攻，甜到掉牙。'
  }
];

// ===== 用户画像 =====
export const portraitData = {
  gender: [
    { value: 65, name: '女性' },
    { value: 35, name: '男性' }
  ],
  age: [
    { value: 32, name: '18-24' },
    { value: 41, name: '25-34' },
    { value: 18, name: '35-44' },
    { value: 9, name: '45+' }
  ]
};

// ===== 实时动态 =====
// 用户行为池（随机组合，模拟无限流）
export const feedActionPool = [
  { action: '播放了', target: '《重生之嫡女归来》第12集' },
  { action: '评论了', target: '《悬疑剧场：午夜追踪》' },
  { action: '分享了', target: '《霸道总裁的小娇妻》' },
  { action: '收藏了', target: '《古装奇缘：凤临天下》' },
  { action: '播放了', target: '《逆袭人生：从零开始》第5集' },
  { action: '点赞了', target: '《甜宠蜜恋：心动信号》' },
  { action: '评论了', target: '《家庭伦理：暖阳之下》' },
  { action: '分享了', target: '《悬疑剧场：午夜追踪》' },
  { action: '追剧了', target: '《古装奇缘：凤临天下》至 60 集' },
  { action: '打赏了', target: '《霸道总裁的小娇妻》第 36 集' },
  { action: '评分了', target: '《重生之嫡女归来》9.6 分' },
  { action: '关注了', target: '演员 沈墨' }
];

// 模拟生成用户手机号
export const userPhonePool = [
  '139****8201', '186****4412', '157****9934', '138****2210',
  '199****6678', '177****3056', '150****7783', '183****1129',
  '188****0932', '131****5567', '152****4480', '136****7791'
];

// ===== 中国省级用户数据（用于地图热力图）=====
// value 单位：万；按各城市汇总到所在省份
export const chinaProvinceData = [
  { name: '北京市', value: 2840 },
  { name: '天津市', value: 980 },
  { name: '河北省', value: 1820 },
  { name: '山西省', value: 680 },
  { name: '内蒙古自治区', value: 520 },
  { name: '辽宁省', value: 1240 },
  { name: '吉林省', value: 580 },
  { name: '黑龙江省', value: 640 },
  { name: '上海市', value: 2615 },
  { name: '江苏省', value: 2000 },
  { name: '浙江省', value: 1140 },
  { name: '安徽省', value: 880 },
  { name: '福建省', value: 920 },
  { name: '江西省', value: 680 },
  { name: '山东省', value: 760 },
  { name: '河南省', value: 880 },
  { name: '湖北省', value: 1240 },
  { name: '湖南省', value: 760 },
  { name: '广东省', value: 3885 },
  { name: '广西壮族自治区', value: 720 },
  { name: '海南省', value: 380 },
  { name: '重庆市', value: 1180 },
  { name: '四川省', value: 1520 },
  { name: '贵州省', value: 580 },
  { name: '云南省', value: 640 },
  { name: '西藏自治区', value: 180 },
  { name: '陕西省', value: 1120 },
  { name: '甘肃省', value: 420 },
  { name: '青海省', value: 220 },
  { name: '宁夏回族自治区', value: 280 },
  { name: '新疆维吾尔自治区', value: 480 },
  { name: '台湾省', value: 320 },
  { name: '香港特别行政区', value: 880 },
  { name: '澳门特别行政区', value: 180 }
];

// 城市坐标 [经度, 纬度] —— 用于「城市分布」模式的散点叠加
export const cityGeoData = [
  { name: '北京', value: 2840, coord: [116.40, 39.90] },
  { name: '上海', value: 2615, coord: [121.47, 31.23] },
  { name: '广州', value: 1980, coord: [113.26, 23.13] },
  { name: '深圳', value: 1905, coord: [114.05, 22.55] },
  { name: '成都', value: 1520, coord: [104.06, 30.67] },
  { name: '武汉', value: 1240, coord: [114.30, 30.59] },
  { name: '重庆', value: 1180, coord: [106.55, 29.56] },
  { name: '西安', value: 1120, coord: [108.93, 34.27] },
  { name: '杭州', value: 1140, coord: [120.16, 30.27] },
  { name: '南京', value: 1080, coord: [118.78, 32.07] },
  { name: '苏州', value: 920, coord: [120.62, 31.32] },
  { name: '天津', value: 980, coord: [117.20, 39.13] },
  { name: '郑州', value: 880, coord: [113.62, 34.75] },
  { name: '长沙', value: 760, coord: [112.94, 28.23] },
  { name: '青岛', value: 760, coord: [120.38, 36.07] }
];

// 城市 -> 省份映射（用于城市 KPI 点击联动地图高亮）
export const cityToProvince = {
  '北京': '北京市',
  '上海': '上海市',
  '广州': '广东省',
  '深圳': '广东省',
  '成都': '四川省'
};

// Aliyun 公开中国省级边界 GeoJSON（标准数据源）
export const CHINA_GEOJSON_URL = 'https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json';
