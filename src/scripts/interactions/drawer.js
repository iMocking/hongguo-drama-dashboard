/* =================================================================
 * 详情抽屉 - 渲染剧集详情
 * ================================================================= */

let drawer = null;
let body = null;

export function initDrawer() {
  drawer = document.getElementById('detail-drawer');
  body = document.getElementById('detail-body');
  if (!drawer || !body) return;

  // 关闭按钮 / backdrop
  drawer.querySelectorAll('[data-drawer-close]').forEach((el) => {
    el.addEventListener('click', closeDrawer);
  });

  // ESC 关闭
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });
}

/** 打开抽屉，展示剧集详情 */
export function showDramaDetail(drama) {
  if (!drawer || !body) return;
  body.innerHTML = renderDetailHTML(drama);
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  // 重新初始化抽屉里的 lucide 图标
  if (window.hgRefreshIcons) window.hgRefreshIcons(drawer);
}

export function closeDrawer() {
  if (!drawer) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
}

function renderDetailHTML(d) {
  const poster = d.title.slice(0, 4);
  return `
    <div class="hg-detail-card">
      <div class="hg-detail-poster">${escapeHtml(poster)}</div>
      <div class="hg-detail-info">
        <h3 class="hg-detail-title">${escapeHtml(d.title)}</h3>
        <div class="hg-detail-meta">题材：${d.theme} · 导演：${d.director}</div>
        <div class="hg-detail-meta">主演：${d.leadingActor}</div>
        <div class="hg-detail-meta">${d.status} · ${d.duration}</div>
      </div>
    </div>

    <div class="hg-detail-stats">
      <div class="hg-detail-stat">
        <div class="hg-detail-stat-label">热度指数</div>
        <div class="hg-detail-stat-value">${d.heat}</div>
      </div>
      <div class="hg-detail-stat">
        <div class="hg-detail-stat-label">总播放量</div>
        <div class="hg-detail-stat-value">${d.plays}${d.playsSuffix}</div>
      </div>
      <div class="hg-detail-stat">
        <div class="hg-detail-stat-label">集数</div>
        <div class="hg-detail-stat-value">${d.episodes}</div>
      </div>
      <div class="hg-detail-stat">
        <div class="hg-detail-stat-label">综合评分</div>
        <div class="hg-detail-stat-value">${d.score}</div>
      </div>
    </div>

    <div class="hg-detail-section-title">剧情简介</div>
    <p class="hg-detail-desc">${escapeHtml(d.desc)}</p>

    <div class="hg-detail-section-title">实时动态</div>
    <p class="hg-detail-desc">
      目前有 <strong style="color:var(--hg-primary-light)">${Math.round(d.heat * 1.2)}</strong> 名用户正在观看此剧，
      弹幕活跃度 <strong style="color:var(--hg-primary-light)">${(d.heat * 0.8).toFixed(1)}k/min</strong>。
    </p>
  `;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
