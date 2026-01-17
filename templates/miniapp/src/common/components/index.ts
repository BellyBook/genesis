/**
 * [INPUT]: 依赖 ./CCScaffold, ./CCNavBar
 * [OUTPUT]: 统一导出所有 components
 * [POS]: common/components 的聚合导出入口
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

export { CCScaffold } from "./CCScaffold";
export type { CCScaffoldProps } from "./CCScaffold";

export { CCNavBar } from "./CCNavBar";
export type { CCNavBarProps } from "./CCNavBar";
