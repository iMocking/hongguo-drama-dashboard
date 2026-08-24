/* =================================================================
 * Tabs 通用切换器
 * 用法：
 *   data-tab-group="xxx" 容器
 *   data-tab-value="yyy" 单个 tab
 *   绑定回调：registerTabGroup('xxx', (val, btn) => {})
 * ================================================================= */

const groups = new Map(); // group -> callback

export function registerTabGroup(groupName, callback) {
  groups.set(groupName, callback);
  bindGroup(groupName);
}

function bindGroup(groupName) {
  const tabs = document.querySelectorAll(
    `[data-tab-group="${groupName}"] .hg-tab`
  );
  tabs.forEach((tab) => {
    if (tab.dataset.bound === '1') return;
    tab.dataset.bound = '1';
    tab.addEventListener('click', (e) => {
      const value = tab.dataset.tabValue;
      // 取消同组其它 active
      tabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const cb = groups.get(groupName);
      if (cb) cb(value, tab, e);
    });
  });
}

/** 程序化切换某组 */
export function setActiveTab(groupName, value) {
  const tabs = document.querySelectorAll(
    `[data-tab-group="${groupName}"] .hg-tab`
  );
  tabs.forEach((t) => {
    t.classList.toggle('is-active', t.dataset.tabValue === value);
  });
  const cb = groups.get(groupName);
  if (cb) cb(value);
}
