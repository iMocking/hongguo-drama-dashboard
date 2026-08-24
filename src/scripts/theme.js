/* =================================================================
 * 红果短剧驾驶舱 - 主题工具
 * 读取 CSS 变量、颜色转换、共享调色板
 * ================================================================= */

const rootStyle = typeof getComputedStyle === 'function'
  ? getComputedStyle(document.documentElement)
  : { getPropertyValue: () => '' };

/** 读取 CSS 变量值 */
export const v = (name) => (rootStyle.getPropertyValue(name) || '').trim();

/** hex -> rgba */
export const hexToRgba = (hex, alpha) => {
  if (!hex) return `rgba(0,0,0,${alpha})`;
  const clean = hex.replace('#', '');
  if (clean.length < 6) return `rgba(0,0,0,${alpha})`;
  const bigint = parseInt(clean, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

/** 缓存主题色 token，避免频繁读取 */
export const tokens = {
  get bg()          { return v('--hg-background'); },
  get primary()     { return v('--hg-primary'); },
  get primaryLight(){ return v('--hg-primary-light'); },
  get primaryDark() { return v('--hg-primary-dark'); },
  get ring()        { return v('--hg-ring'); },
  get muted()       { return v('--hg-muted'); },
  get mutedFg()     { return v('--hg-muted-foreground'); },
  get ink()         { return v('--hg-ink'); },
  get ink2()        { return v('--hg-ink-2'); },
  get ink3()        { return v('--hg-ink-3'); },
  get border()      { return v('--hg-card-border'); },
  get popover()     { return v('--hg-popover'); },
  get info()        { return v('--hg-state-info'); },
  get warning()     { return v('--hg-state-warning'); },
  get success()     { return v('--hg-state-success'); },
  get surface2()    { return v('--hg-surface-2'); },

  /** 共享调色板 */
  get palette() {
    return [
      this.primaryLight, this.primary, this.primaryDark,
      this.ring, this.mutedFg, this.info, this.warning, this.success
    ];
  }
};

/** 通用金色 tooltip 样式 */
export const goldenTooltip = {
  backgroundColor: () => tokens.popover || '#1a1814',
  borderColor: () => tokens.primary || '#c9913f',
  borderWidth: 1,
  textStyle: { color: () => tokens.ink || '#f5f0e6' },
  extraCssText: 'box-shadow: 0 4px 16px rgba(0,0,0,0.3);'
};

/** 主题切换：dark / light */
export function setTheme(mode) {
  document.documentElement.setAttribute('data-theme', mode);
  document.documentElement.classList.toggle('dark', mode === 'dark');
}
