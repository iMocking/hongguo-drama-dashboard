/* =================================================================
 * 实时动态 Feed - 无缝滚动 + 随机生成
 * ================================================================= */
import { feedActionPool, userPhonePool } from '../../data/mock-data.js';
import { formatNow } from './datetime.js';

const FEED_VISIBLE = 8;       // 可见区间大约 8 条
const FEED_DUPLICATES = 2;    // 复制两份保证无缝滚动

const pad = (n) => String(n).padStart(2, '0');

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function buildFeedItem() {
  const phone = randomItem(userPhonePool);
  const action = randomItem(feedActionPool);
  return { phone, action, time: shortTime() };
}

function shortTime(date = new Date()) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function renderItem({ phone, action, time }) {
  return `<div class="hg-feed-item">
    <span class="hg-feed-meta">${time}</span>
    <span class="hg-feed-action"><strong>用户 ${phone}</strong> ${action.action} ${action.target}</span>
  </div>`;
}

/**
 * 渲染 Feed 列表到容器
 * @param {HTMLElement} container
 * @param {number} count 单份条数
 */
export function renderFeed(container, count = FEED_VISIBLE) {
  if (!container) return;
  const items = Array.from({ length: count }, buildFeedItem);

  // 复制一份用于无缝滚动
  const html = items.map(renderItem).join('');
  let finalHtml = '';
  for (let i = 0; i < FEED_DUPLICATES; i++) {
    finalHtml += html;
  }
  container.innerHTML = finalHtml;
}

/**
 * 在 Feed 顶部插入一条新动态（可选 - 实时推送效果）
 */
export function pushFeedItem(container) {
  if (!container) return;
  const item = buildFeedItem();
  // 在两份列表的最前都插入相同项
  const html = renderItem(item);
  // 找到所有 hg-feed-item，分成两组分别前置插入
  const groups = FEED_DUPLICATES;
  const half = Math.floor(container.children.length / groups);
  for (let g = 0; g < groups; g++) {
    const rangeStart = g * half;
    // 用 insertAdjacentHTML 插入
    const firstInGroup = container.children[rangeStart];
    if (firstInGroup) {
      firstInGroup.insertAdjacentHTML('beforebegin', html);
    }
  }
  // 同时移除末尾两组的最后一项以保持平衡
  for (let g = 0; g < groups; g++) {
    const lastInGroup = container.children[(g + 1) * half - 1];
    if (lastInGroup) lastInGroup.remove();
  }
}
