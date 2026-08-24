/* =================================================================
 * TOP 热播短剧榜 - 渲染 + 排序 + 点击回调
 * ================================================================= */
import { dramaRankList } from '../../data/mock-data.js';

let onSelectCallback = null;
let currentSortKey = 'heat';

/**
 * 渲染榜单
 * @param {HTMLElement} container
 * @param {'heat'|'plays'} sortKey
 */
export function renderRankList(container, sortKey = currentSortKey) {
  if (!container) return;
  currentSortKey = sortKey;

  const sorted = [...dramaRankList].sort((a, b) =>
    sortKey === 'heat' ? b.heat - a.heat : b.plays - a.plays
  );

  // 计算相对最大值用于条形宽度
  const max = Math.max(...sorted.map((d) => (sortKey === 'heat' ? d.heat : d.plays)));

  container.innerHTML = sorted
    .map((d, i) => {
      const rank = i + 1;
      const isTop3 = rank <= 3;
      const medal = ['trophy', 'medal', 'award'][rank - 1] || null;
      const rankBadge = medal
        ? `<span class="hg-rank-num is-top"><i data-lucide="${medal}" class="hg-rank-medal"></i></span>`
        : `<span class="hg-rank-num">${rank}</span>`;
      const value = sortKey === 'heat' ? d.heat : d.plays + (d.playsSuffix || '');
      const barWidth = Math.round(
        (sortKey === 'heat' ? d.heat : d.plays) / max * 100
      );
      return `<div class="hg-rank-row" data-title="${escapeAttr(d.title)}">
        ${rankBadge}
        <span class="hg-rank-title">${d.title}</span>
        <span class="hg-rank-heat">${value}</span>
        <div class="hg-rank-bar"><span style="width:${barWidth}%"></span></div>
      </div>`;
    })
    .join('');

  // 绑定点击
  container.querySelectorAll('.hg-rank-row').forEach((row) => {
    row.addEventListener('click', () => {
      const title = row.dataset.title;
      const drama = dramaRankList.find((d) => d.title === title);
      if (drama && onSelectCallback) onSelectCallback(drama);
    });
  });
}

/** 注册点击回调 */
export function onRankSelect(cb) {
  onSelectCallback = cb;
}

function escapeAttr(s) {
  return String(s).replace(/"/g, '&quot;');
}
