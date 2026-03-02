# web-project - React 19 前端应用
React 19 + TypeScript + Vite 6 + TailwindCSS V4 + shadcn/ui + Framer Motion

## 目录结构

```
web-project/
├── src/                    # 源代码
│   ├── components/         # 通用组件
│   │   └── ui/            # shadcn/ui 组件（微拟物升级版）
│   ├── lib/               # 工具函数
│   ├── hooks/             # 自定义 Hooks
│   ├── features/          # 业务功能模块
│   ├── main.tsx           # 应用入口
│   ├── App.tsx            # 根组件
│   └── index.css          # 全局样式 + CSS 变量
├── public/                # 静态资源
├── package.json           # 依赖配置
├── vite.config.ts         # Vite 配置
├── tsconfig.json          # TypeScript 配置入口
├── tsconfig.app.json      # 应用 TS 配置（含路径别名 @/、Vite 类型声明）
├── tsconfig.node.json     # Node 端 TS 配置
├── components.json        # shadcn/ui 配置
└── eslint.config.js       # ESLint 配置
```

## 技术栈

| 类别 | 技术 | 版本 |
|------|------|------|
| 语言 | TypeScript | 5.7.x |
| 框架 | React | 19.x |
| 构建 | Vite | 6.x |
| 样式 | TailwindCSS | 4.x |
| 组件 | shadcn/ui | latest |
| 动效 | Framer Motion | 11.x |
| 图标 | lucide-react + react-icons | latest |

## 设计系统约束

- 所有颜色必须使用 CSS 变量（--color-*）
- 所有 UI 组件必须基于 shadcn/ui
- 禁止硬编码样式值（#hex, rgb()）
- 微拟物语言：渐变背景 + 三层阴影 + 大圆角（20px+）

## 开发命令

```bash
npm install    # 安装依赖
npm run dev    # 启动开发服务器
npm run build  # 类型检查 + 生产构建
npm run preview # 预览生产构建
```

## 路径别名

```typescript
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
```

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
