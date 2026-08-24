# 红果短剧数据驾驶舱 · 优化版

> Hongguo Short Drama Data Cockpit — 红果短剧平台的可视化数据驾驶舱，基于 ECharts + Tailwind CSS + Vite 构建。

---

## ✨ 功能特性

| 模块 | 说明 |
|------|------|
| 🎯 **头部 KPI** | 总播放量、今日新增、热播剧集、覆盖城市，支持自动刷新与计数动画 |
| 🎬 **题材分布** | 饼图展示甜宠 / 霸总 / 重生 / 古装 / 悬疑等题材占比 |
| 📈 **热度趋势** | 折线图，支持「近 7 天 / 近 30 天 / 本季度」三种时间维度切换 |
| 🎨 **风格指标** | 水平柱状图，呈现励志 / 悬疑 / 喜剧 / 虐恋 / 爽剧的风格指数 |
| 🗺️ **中国地区热力图** | 省级热力 + 城市散点双模式，支持城市 KPI 联动高亮省份 |
| 🏆 **TOP 热播榜** | 短剧排行榜，支持按热度 / 播放量排序，点击查看剧集详情抽屉 |
| 👥 **用户画像** | 性别 & 年龄段分布雷达 / 环形图 |
| 📡 **实时动态** | 用户行为滚动信息流，模拟无限流播放 / 评论 / 分享 / 打赏等 |

---

## 🛠 技术栈

- **构建工具**：[Vite 5](https://vitejs.dev/)
- **图表引擎**：[Apache ECharts 5.5](https://echarts.apache.org/)
- **样式框架**：[Tailwind CSS 3.4](https://tailwindcss.com/) + 自定义暗黑主题
- **图标库**：[Lucide](https://lucide.dev/)
- **地图数据**：阿里云 DataV 公开 GeoJSON（`geo.datav.aliyun.com`）

---

## 📁 目录结构

```
hongguo-drama-dashboard/
├── index.html              # 入口 HTML（三栏布局骨架）
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.js             # 应用入口：初始化图表、交互、事件
│   ├── data/
│   │   └── mock-data.js    # Mock 数据集（KPI / 题材 / 热度 / 榜单 / 省份等）
│   ├── scripts/
│   │   ├── theme.js        # ECharts 全局配色主题
│   │   ├── charts/         # 各图表初始化 & 控制逻辑
│   │   │   ├── china-map-chart.js
│   │   │   ├── heat-chart.js
│   │   │   ├── portrait-chart.js
│   │   │   ├── styles-chart.js
│   │   │   ├── themes-chart.js
│   │   │   └── metro-chart.js
│   │   └── interactions/   # 交互模块
│   │       ├── count-up.js    # 数字滚动动画 & KPI 刷新
│   │       ├── datetime.js    # 实时时钟
│   │       ├── drawer.js      # 剧集详情抽屉
│   │       ├── feed.js        # 实时动态信息流
│   │       ├── rank-list.js   # 排行榜渲染
│   │       ├── tabs.js        # Tab 切换
│   │       └── toast.js       # Toast 提示
│   └── styles/             # 样式分层（按加载顺序）
│       ├── theme.css       # CSS 变量 / 暗黑主题
│       ├── main.css        # Tailwind 入口
│       ├── layout.css      # 三栏网格 / 面板 / 头部布局
│       ├── components.css  # KPI / Tab / 抽屉 / Toast 等组件样式
│       ├── animations.css  # 入场动画 / 扫描线 / 呼吸效果
│       └── responsive.css  # 移动端适配
└── dist/                   # 构建产物（Vite 输出）
```

---

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 本地开发

```bash
npm run dev
```

启动后访问 `http://localhost:5173`（Vite 默认端口）。

### 生产构建

```bash
npm run build
```

产物输出到 `dist/` 目录。

### 预览构建结果

```bash
npm run preview
```

---

## 🔌 接入真实数据

当前项目使用 `src/data/mock-data.js` 中的 Mock 数据。如需接入真实数据源，建议按以下方式替换：

### 方式一：直接替换数据对象

将 `mock-data.js` 中的各常量替换为你后端 API 返回的真实数据（结构保持不变即可，无需改动图表代码）。

```js
// 示例：替换为后端返回
export const dramaRankList = await fetch('/api/drama/rank').then(r => r.json());
```

### 方式二：在入口处异步加载

修改 `src/main.js` 的 `bootstrap()` 函数，在初始化图表前先请求接口：

```js
async function bootstrap() {
  const [kpi, rank, provinces] = await Promise.all([
    fetch('/api/kpi').then(r => r.json()),
    fetch('/api/drama/rank').then(r => r.json()),
    fetch('/api/geo/provinces').then(r => r.json()),
  ]);
  // 覆盖 mock-data 的导出 ...
}
```

### 数据字段契约（保持与 mock-data.js 一致）

| 数据对象 | 关键字段 |
|----------|----------|
| `headerKpi` | `totalPlays`, `todayAdded`, `hotSeries`, `cities` |
| `cityKpiList` | `[{ name, value, suffix }]` |
| `themesData` | `[{ value, name }]` |
| `heatTrend` | `{ '7d': { categories, values }, '30d': {...}, 'season': {...} }` |
| `stylesData` | `{ categories, values }` |
| `dramaRankList` | `[{ rank, title, theme, heat, plays, playsSuffix, episodes, ... }]` |
| `portraitData` | `{ gender: [{value,name}], age: [{value,name}] }` |
| `chinaProvinceData` | `[{ name, value }]`（省份名需与 GeoJSON 中 `name` 完全一致） |
| `cityGeoData` | `[{ name, value, coord: [lng, lat] }]` |

---

## 🎯 获取真实短剧统计数据的途径

### 一、官方开放平台 / 合作 API

| 平台 | 说明 | 入口 |
|------|------|------|
| **红果短剧开放平台**（如有） | 首选，直接对接平台方的官方数据 API，可获取播放、用户、收入、剧集元数据等最全维度 | 需与红果商务 / 运营团队申请 API Key 与接口文档 |
| **巨量引擎 / 字节跳动开放平台** | 红果短剧隶属字节系，相关广告投放、用户行为数据可能通过巨量侧开放接口获取 | [open.oceanengine.com](https://open.oceanengine.com/) |

### 二、第三方数据监测机构

| 机构 / 产品 | 覆盖维度 | 备注 |
|-------------|----------|------|
| **骨朵数据** | 网络剧 / 短剧热度榜、播放量、舆情 | guoduo.ai，提供 Web 端查询与部分付费 API |
| **云合数据** | 剧集全网热度、舆情、艺人热度、分账预估 | yunhedata.com，行业报告 + API 服务 |
| **艺恩数据** | 影视内容热度、受众画像、票房 / 分账 | endata.com.cn |
| **灯塔专业版** | 影视内容热度榜、舆情指数 | 阿里系，taopiaopiao.com / 灯塔 APP |
| **猫眼专业版** | 热度、票房、舆情 | maoyan.com |
| **DataEye / 热云数据** | 短剧买量投放、素材、渠道数据 | 侧重广告投放监测，适合投放侧分析 |

### 三、公共爬虫 / 公开榜单（适用于 Demo 阶段）

> ⚠️ 仅供研究 / Demo 使用，商业化请遵守平台 `robots.txt` 与用户协议。

1. **红果短剧 App / H5 榜单页**：热播榜 / 飙升榜 / 新剧榜等公开榜单，可抓包提取接口（通常是 JSON 接口）
2. **七麦数据 / 蝉大师**：应用商店排行、下载量预估（适合评估 App 整体趋势）
3. **微信指数 / 巨量算数**：关键词热度趋势（如「红果短剧」「短剧重生」等主题词的搜索 / 讨论量）
4. **微博热搜 / 抖音热点**：舆情与话题数据

### 四、行业报告（市场规模、用户画像等宏观数据）

- **艾瑞咨询 iResearch**：短剧行业白皮书
- **QuestMobile / 易观分析**：移动互联网用户画像、细分赛道数据
- **CNNIC**：中国互联网络发展状况统计报告（网民规模、视频用户数等宏观数据）

---

## 📱 响应式与浏览器支持

- 桌面端 ≥ 1280px：三栏完整布局
- 平板 / 移动端：单列滚动布局，顶部汉堡菜单快速回顶
- 最低支持：Chrome 90+ / Safari 15+ / Firefox 90+（ESM + CSS Grid + CSS Vars）

---

## 📜 License

项目内 Mock 数据仅供演示使用。
