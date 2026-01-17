/**
 * [INPUT]: 依赖 ./useLayout
 * [OUTPUT]: 统一导出所有 hooks
 * [POS]: common/hooks 的聚合导出入口
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

export { useLayout } from "./useLayout";
export type { LayoutInfo, UseLayoutOptions } from "./useLayout";
