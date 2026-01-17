# bunmini - Taro 跨端小程序
Taro 4.x + React 18 + TypeScript + Tailwind CSS v4 + weapp-tailwindcss + tweakcn

<directory>
src/ - 源代码 (2子目录: pages, assets)
config/ - 构建配置 (Vite + Taro)
dist/ - 构建产物 (微信小程序)
types/ - TypeScript 类型定义
</directory>

<config>
package.json - 依赖管理，scripts: dev:weapp/build:weapp/dev:h5 等
config/index.ts - Taro + Vite + Tailwind CSS 集成配置
project.config.json - 微信小程序项目配置
tsconfig.json - TypeScript 编译配置
babel.config.js - Babel 转换配置
.eslintrc - ESLint 代码规范
</config>

## 技术栈
- **框架**: Taro 4.1.10 + React 18
- **样式**: Tailwind CSS v4 + weapp-tailwindcss (rem→rpx)
- **主题**: tweakcn 赛博霓虹设计系统
- **构建**: Vite 4.x

## 开发命令
```bash
bun run dev:weapp    # 微信小程序开发
bun run dev:h5       # H5 开发
bun run dev:alipay   # 支付宝小程序
bun run dev:tt       # 抖音小程序
bun run build:weapp  # 微信小程序生产构建
```

## 设计令牌
- `bg-primary` / `text-primary-foreground` - 主色 (#ff00c8 霓虹粉)
- `bg-accent` / `text-accent-foreground` - 强调色 (#00ffcc 赛博青)
- `bg-card` / `bg-background` - 卡片/背景色
- `text-foreground` / `text-muted-foreground` - 文字色
- `border-border` / `bg-input` - 边框/输入框
- `bg-destructive` - 危险操作色

## 分形文档协议
本项目遵循 GEB 分形文档系统：
- L1: /CLAUDE.md (本文件)
- L2: 各模块 CLAUDE.md
- L3: 文件头部 INPUT/OUTPUT/POS 注释
