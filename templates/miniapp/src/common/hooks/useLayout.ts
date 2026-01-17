/**
 * [INPUT]: 依赖 @tarojs/taro 的 getSystemInfoSync/getMenuButtonBoundingClientRect，依赖 react 的 useState/useEffect
 * [OUTPUT]: 对外提供 useLayout hook、LayoutInfo 类型
 * [POS]: common/hooks 的布局信息获取器，供页面骨架组件和自定义导航栏消费
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'

/**
 * 布局信息接口
 *
 * @example
 * ```tsx
 * const layout = useLayout()
 *
 * // 外部调用只需关心这两个值
 * layout.navBar         // 导航栏总高度，用于内容区 paddingTop
 * layout.tabBarTotal    // TabBar 总高度，用于内容区 paddingBottom
 *
 * // 其他常用
 * layout.screenWidth    // 屏幕宽度
 * layout.screenHeight   // 屏幕高度
 * layout.capsuleLeft    // 胶囊左边距，避开胶囊区域时使用
 *
 * // CCNavBar 内部使用（外部无需关心）
 * layout.statusBar      // 状态栏高度
 * layout.navContent     // 导航栏内容区高度
 * layout.navBottomGap     // 导航栏底部内边距
 * ```
 */
export interface LayoutInfo {
  /** 状态栏高度 (px)，显示时间、电量、信号的区域 */
  statusBar: number

  /**
   * 导航栏内容区高度 (px)，胶囊按钮所在区域
   * @internal CCNavBar 内部使用，外部请直接使用 navBar
   */
  navContent: number

  /**
   * 导航栏底部内边距 (px)
   * @internal CCNavBar 内部使用，外部请直接使用 navBar
   */
  navBottomGap: number

  /**
   * 导航栏总高度 (px) = statusBar + navContent + navBottomGap
   * @description 外部调用直接使用此值即可，无需关心内部细节
   */
  navBar: number

  /** 底部安全区域高度 (px)，Home 指示条区域，非全面屏为 0 */
  safeBottom: number

  /** TabBar 内容高度 (px)，不含安全区域 */
  tabBar: number

  /** TabBar 总高度 (px) = tabBar + safeBottom */
  tabBarTotal: number

  /** 胶囊按钮宽度 (px) */
  capsuleWidth: number

  /** 胶囊按钮左边距 (px)，即导航栏内容区可用宽度 */
  capsuleLeft: number

  /** 屏幕宽度 (px) */
  screenWidth: number

  /** 屏幕高度 (px) */
  screenHeight: number
}

/**
 * 获取页面布局信息
 *
 * 包含状态栏、导航栏、底部安全区域、TabBar、胶囊按钮、屏幕尺寸等信息，
 * 用于自定义导航栏和页面骨架布局计算。
 *
 * @param options - 布局配置
 * @param options.tabBarHeight - TabBar 内容高度，默认 50px
 * @param options.navBottomGap - 导航栏底部内边距，默认 8px
 * @returns 布局信息对象
 *
 * @example 基础用法
 * ```tsx
 * function MyPage() {
 *   const layout = useLayout()
 *
 *   return (
 *     <View style={{ paddingTop: layout.navBar }}>
 *       内容区域
 *     </View>
 *   )
 * }
 * ```
 *
 * @example 自定义 TabBar 高度
 * ```tsx
 * function MyPage() {
 *   const layout = useLayout(60) // TabBar 高度 60px
 *
 *   return (
 *     <View style={{ paddingBottom: layout.tabBarTotal }}>
 *       内容区域
 *     </View>
 *   )
 * }
 * ```
 *
 * @example 自定义导航栏
 * ```tsx
 * function CustomNavBar() {
 *   const layout = useLayout()
 *
 *   return (
 *     <View
 *       style={{
 *         height: layout.navBar,
 *         paddingTop: layout.statusBar,
 *       }}
 *     >
 *       <View
 *         style={{
 *           height: layout.navContent,
 *           maxWidth: layout.capsuleLeft, // 避开胶囊按钮
 *         }}
 *       >
 *         导航栏内容
 *       </View>
 *     </View>
 *   )
 * }
 * ```
 *
 * @example 配合 CCScaffold 使用
 * ```tsx
 * function HomePage() {
 *   return (
 *     <CCScaffold
 *       topBar={<CustomNavBar />}
 *       bottomBar={<TabBar />}
 *     >
 *       <View>页面内容</View>
 *     </CCScaffold>
 *   )
 * }
 * ```
 */
export interface UseLayoutOptions {
  /** TabBar 内容高度，默认 50px */
  tabBarHeight?: number
  /** 导航栏底部内边距，默认 8px */
  navBottomGap?: number
}

export function useLayout(options: UseLayoutOptions = {}): LayoutInfo {
  const { tabBarHeight = 50, navBottomGap = 8 } = options

  const [layout, setLayout] = useState<LayoutInfo>({
    statusBar: 0,
    navContent: 0,
    navBottomGap,
    navBar: 0,
    safeBottom: 0,
    tabBar: tabBarHeight,
    tabBarTotal: tabBarHeight,
    capsuleWidth: 0,
    capsuleLeft: 0,
    screenWidth: 0,
    screenHeight: 0,
  })

  useEffect(() => {
    const systemInfo = Taro.getSystemInfoSync()
    const capsule = Taro.getMenuButtonBoundingClientRect()

    // 状态栏高度（顶部安全区域）
    const statusBar = systemInfo.safeArea?.top || systemInfo.statusBarHeight || 0

    // 胶囊与状态栏的间距
    const capsuleMarginTop = capsule.top - statusBar

    // 导航栏内容区高度（胶囊高度 + 上下间距）
    const navContent = capsule.height + capsuleMarginTop * 2

    // 底部安全区域
    const safeBottom = systemInfo.screenHeight - (systemInfo.safeArea?.bottom || systemInfo.screenHeight)

    setLayout({
      statusBar,
      navContent,
      navBottomGap,
      navBar: statusBar + navContent + navBottomGap,
      safeBottom,
      tabBar: tabBarHeight,
      tabBarTotal: tabBarHeight + safeBottom,
      capsuleWidth: capsule.width,
      capsuleLeft: capsule.left,
      screenWidth: systemInfo.screenWidth,
      screenHeight: systemInfo.screenHeight,
    })
  }, [tabBarHeight, navBottomGap])

  return layout
}
