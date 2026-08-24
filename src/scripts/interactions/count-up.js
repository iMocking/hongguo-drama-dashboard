/* =================================================================
 * KPI 计数动画 - easeOutQuart 缓动
 * 支持 data-count-up / data-suffix；refreshKPI 刷新数值
 * ================================================================= */
import { headerKpi } from '../../data/mock-data.js';

function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }

/** 单个元素计数到 target */
export function animateCountUp(el, target, suffix = '') {
  const isDecimal = target % 1 !== 0;
  const duration = 1600;
  const start = performance.now();
  const initial = 0;

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = easeOutQuart(progress);
    const current = initial + (target - initial) * eased;
    el.textContent = (isDecimal
      ? current.toFixed(1)
      : Math.round(current).toLocaleString()) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/** 入口：扫描所有 [data-count-up] 启动计数 */
export function initCountUpAll() {
  document.querySelectorAll('[data-count-up]').forEach((el) => {
    const target = parseFloat(el.dataset.countUp);
    const suffix = el.dataset.suffix || '';
    if (!Number.isNaN(target)) animateCountUp(el, target, suffix);
  });
}

/** 刷新头部 KPI（小幅波动） */
export function refreshHeaderKPI() {
  const j = headerKpi.jitter;
  const next = {
    totalPlays: +(headerKpi.totalPlays + rand(j.totalPlays[0], j.totalPlays[1])).toFixed(1),
    todayAdded: headerKpi.todayAdded + Math.round(rand(j.todayAdded[0], j.todayAdded[1])),
    hotSeries:  headerKpi.hotSeries  + Math.round(rand(j.hotSeries[0],  j.hotSeries[1])),
    cities:     headerKpi.cities
  };

  document.querySelectorAll('[data-count-up]').forEach((el) => {
    const key = el.dataset.key;
    if (!key || !(key in next)) return;
    animateCountUp(el, next[key], el.dataset.suffix || '');
  });

  return next;
}

function rand(min, max) {
  return Math.random() * (max - min) + min;
}
