/**
 * [INPUT]: 依赖 @tarojs/components 的 View/Text，依赖 @tarojs/taro 的 navigateBack，依赖 clsx，依赖 @/common/hooks 的 useLayout，依赖 lucide-react 的 ChevronLeft
 * [OUTPUT]: 对外提供 CCNavBar 组件、CCNavBarProps 类型
 * [POS]: common/components 的导航栏组件，配合 CCScaffold 使用
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { ReactNode } from 'react'
import clsx from 'clsx'
import { ChevronLeft } from 'lucide-react'
import { useLayout } from '@/common/hooks'

/**
 * CCNavBar 组件属性
 *
 * @example
 * ```tsx
 * <CCNavBar
 *   title="首页"
 *   showBack={false}
 *   backgroundColor="bg-white"
 *   textColor="text-gray-900"
 *   rightContent={<MoreIcon />}
 * />
 * ```
 */
export interface CCNavBarProps {
  /** 导航栏标题 */
  title?: string
  /** 是否显示返回按钮，默认 true */
  showBack?: boolean
  /** 背景色 class，如 "bg-white"、"bg-transparent" */
  backgroundColor?: string
  /** 文字颜色 class，如 "text-gray-900"、"text-white" */
  textColor?: string
  /** 右侧自定义内容 */
  rightContent?: ReactNode
  /** 返回按钮点击回调，不传则默认调用 Taro.navigateBack */
  onBack?: () => void
}

/**
 * 自定义导航栏组件
 *
 * 自动适配状态栏高度，支持返回按钮、标题、右侧自定义内容。
 * 配合 CCScaffold 的 topBar 使用。
 *
 * @example 基础用法
 * ```tsx
 * function DetailPage() {
 *   return (
 *     <CCScaffold topBar={<CCNavBar title="详情" />}>
 *       <View>页面内容</View>
 *     </CCScaffold>
 *   )
 * }
 * ```
 *
 * @example 首页（无返回按钮）
 * ```tsx
 * function HomePage() {
 *   return (
 *     <CCScaffold topBar={<CCNavBar title="首页" showBack={false} />}>
 *       <View>页面内容</View>
 *     </CCScaffold>
 *   )
 * }
 * ```
 *
 * @example 透明背景 + 白色文字
 * ```tsx
 * function BannerPage() {
 *   return (
 *     <CCScaffold
 *       topBar={
 *         <CCNavBar
 *           title="详情"
 *           backgroundColor="bg-transparent"
 *           textColor="text-white"
 *         />
 *       }
 *     >
 *       <View>页面内容</View>
 *     </CCScaffold>
 *   )
 * }
 * ```
 *
 * @example 右侧自定义内容
 * ```tsx
 * function SettingPage() {
 *   return (
 *     <CCScaffold
 *       topBar={
 *         <CCNavBar
 *           title="设置"
 *           rightContent={
 *             <View onClick={handleSave}>
 *               <Text className="text-blue-500">保存</Text>
 *             </View>
 *           }
 *         />
 *       }
 *     >
 *       <View>页面内容</View>
 *     </CCScaffold>
 *   )
 * }
 * ```
 *
 * @example 自定义返回逻辑
 * ```tsx
 * function FormPage() {
 *   const handleBack = () => {
 *     // 弹窗确认是否离开
 *     Taro.showModal({
 *       title: '确认离开？',
 *       content: '表单内容将不会保存',
 *       success: (res) => {
 *         if (res.confirm) Taro.navigateBack()
 *       }
 *     })
 *   }
 *
 *   return (
 *     <CCScaffold topBar={<CCNavBar title="编辑" onBack={handleBack} />}>
 *       <View>表单内容</View>
 *     </CCScaffold>
 *   )
 * }
 * ```
 */
export function CCNavBar({
  title = '',
  showBack = true,
  backgroundColor = 'bg-white/80',
  textColor = 'text-gray-900',
  rightContent,
  onBack,
}: CCNavBarProps) {
  const layout = useLayout()

  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      Taro.navigateBack()
    }
  }

  return (
    <View
      className={clsx('backdrop-blur-md', backgroundColor)}
      style={{
        paddingTop: layout.statusBar,
        paddingBottom: layout.navBottomGap,
      }}
    >
      {/* 导航栏内容区 */}
      <View
        className="flex items-center justify-between px-4 relative"
        style={{ height: layout.navContent }}
      >
        {/* 左侧返回按钮 */}
        <View className="flex items-center">
          {showBack && (
            <View
              className="flex items-center justify-center w-8 h-8 rounded-full active:bg-gray-100"
              onClick={handleBack}
            >
              <ChevronLeft className={clsx('w-6 h-6', textColor)} />
            </View>
          )}
        </View>

        {/* 中间标题 */}
        <View className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <Text className={clsx('text-lg font-medium', textColor)}>{title}</Text>
        </View>

        {/* 右侧内容 */}
        <View className="flex items-center">{rightContent}</View>
      </View>
    </View>
  )
}
