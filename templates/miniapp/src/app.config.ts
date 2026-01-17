/**
 * [INPUT]: 依赖 Taro 全局 defineAppConfig
 * [OUTPUT]: 对外提供应用配置（页面路由、窗口样式）
 * [POS]: src/ 的应用配置，定义页面列表和全局窗口样式
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
export default defineAppConfig({
  pages: ["pages/index/index"],
  window: {
    backgroundTextStyle: "light",
    // 使用自定义导航栏，隐藏原生导航栏
    navigationStyle: "custom",
  },
});
