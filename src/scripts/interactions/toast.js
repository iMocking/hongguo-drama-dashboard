/* =================================================================
 * Toast 通知
 * showToast('数据已刷新', 'success')
 * ================================================================= */

const ICONS = {
  success: 'check-circle-2',
  info: 'info',
  warning: 'alert-triangle',
  error: 'alert-octagon'
};

let wrap = null;

function ensureWrap() {
  if (wrap) return wrap;
  wrap = document.getElementById('toast-wrap');
  return wrap;
}

export function showToast(message, type = 'info', duration = 2400) {
  const container = ensureWrap();
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'hg-toast';
  toast.innerHTML = `<i data-lucide="${ICONS[type] || ICONS.info}" class="h-4 w-4"></i><span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  if (window.hgRefreshIcons) window.hgRefreshIcons(toast);

  // 入场
  requestAnimationFrame(() => toast.classList.add('is-show'));

  // 自动消失
  setTimeout(() => {
    toast.classList.remove('is-show');
    setTimeout(() => toast.remove(), 320);
  }, duration);
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
