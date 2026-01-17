/**
 * [INPUT]: 依赖 react 的 PropsWithChildren，依赖 @tarojs/taro 的 useLaunch
 * [OUTPUT]: 对外提供 App 根组件
 * [POS]: src/ 的应用入口，包裹所有页面组件
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
import { PropsWithChildren } from 'react'
import { useLaunch } from '@tarojs/taro'

import './app.css'

function App({ children }: PropsWithChildren<any>) {
  useLaunch(() => {
    console.log('App launched.')
  })

  // children 是将要会渲染的页面
  return children
}
  


export default App
