/**
 * rem 相关工具函数
 */

// 设计稿宽度
const DESIGN_WIDTH = 750;

/**
 * 设置 rem 基准值
 * @param designWidth 设计稿宽度，默认 750
 */
export function setRem(designWidth: number = DESIGN_WIDTH) {
  const html = document.documentElement;
  const clientWidth = html.clientWidth || document.body.clientWidth;
  let fontSize = 0;
  if (clientWidth) {
    fontSize = (14 * clientWidth) / designWidth;
  } else {
    fontSize = 14;
  }
  html.style.fontSize = Math.max(fontSize, 14) + "px";
}

/**
 * px 转 rem
 * @param px 像素值
 * @param rootValue rem 基准值，默认 75 (750/10)
 */
export function px2rem(px: number, rootValue: number = 75): string {
  return px / rootValue + "rem";
}

/**
 * rem 转 px
 * @param rem rem 值
 * @param rootValue rem 基准值，默认 75
 */
export function rem2px(rem: number, rootValue: number = 75): number {
  return rem * rootValue;
}

// 监听窗口大小变化
if (typeof window !== "undefined") {
  window.addEventListener("resize", () => setRem(), false);
  window.addEventListener("orientationchange", () => setRem(), false);
}
