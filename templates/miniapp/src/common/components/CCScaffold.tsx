/**
 * [INPUT]: 依赖 @tarojs/components 的 View，依赖 clsx，依赖 @/common/hooks 的 useLayout
 * [OUTPUT]: 对外提供 CCScaffold 组件、CCScaffoldProps 类型
 * [POS]: common/components 的页面骨架组件，提供统一的顶栏/底栏/内容区布局
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { View } from "@tarojs/components";
import { ReactNode, CSSProperties } from "react";
import clsx from "clsx";
import { useLayout } from "@/common/hooks";

export interface CCScaffoldProps {
  /** 顶部导航栏 */
  topBar?: ReactNode;
  /** 底部标签栏 */
  bottomBar?: ReactNode;
  /** 页面内容 */
  children?: ReactNode;
  /** 背景色 class */
  backgroundColor?: string;
}

/**
 * 页面骨架组件，提供固定顶栏/底栏/可滚动内容区的统一布局
 */
export function CCScaffold({
  topBar,
  bottomBar,
  children,
  backgroundColor = "bg-white",
}: CCScaffoldProps) {
  const layout = useLayout();

  const cssVars = {
    "--nav-bar": `${layout.navBar}px`,
    "--tab-bar-total": `${layout.tabBarTotal}px`,
  } as CSSProperties;

  return (
    <View
      className={clsx("max-h-screen relative", backgroundColor)}
      style={cssVars}
    >
      {/* 顶部导航栏 */}
      {topBar && (
        <View className="fixed top-0 left-0 right-0 z-50">{topBar}</View>
      )}

      {/* 主要内容区域 */}
      <View
        className={clsx(
          "h-screen overflow-y-auto",
          topBar && "pt-[var(--nav-bar)]",
          bottomBar && "pb-[var(--tab-bar-total)]",
        )}
      >
        {children}
      </View>

      {/* 底部标签栏 */}
      {bottomBar && (
        <View className="fixed bottom-0 left-0 right-0 z-50">{bottomBar}</View>
      )}
    </View>
  );
}
