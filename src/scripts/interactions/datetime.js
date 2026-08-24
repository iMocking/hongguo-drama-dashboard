/* =================================================================
 * 实时时钟 - 顶部 datetime 每秒刷新
 * ================================================================= */

const pad = (n) => String(n).padStart(2, '0');

/** 格式化：YYYY-MM-DD HH:mm:ss */
export function formatNow(date = new Date()) {
  const y = date.getFullYear();
  const m = pad(date.getMonth() + 1);
  const d = pad(date.getDate());
  const hh = pad(date.getHours());
  const mm = pad(date.getMinutes());
  const ss = pad(date.getSeconds());
  return `${y}-${m}-${d} ${hh}:${mm}:${ss}`;
}

let timer = null;

/** 启动实时时钟 */
export function startClock(el = document.getElementById('header-datetime')) {
  if (!el) return;
  if (timer) clearInterval(timer);
  el.textContent = formatNow();
  timer = setInterval(() => {
    el.textContent = formatNow();
  }, 1000);
}

/** 停止时钟 */
export function stopClock() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}
