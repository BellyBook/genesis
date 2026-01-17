# config/
> L2 | 父级: /CLAUDE.md

## 成员清单
index.ts: 核心配置，Taro + Vite + Tailwind CSS 插件集成
dev.ts: 开发环境配置，热更新等
prod.ts: 生产环境配置，压缩混淆等

## 配置要点
- Vite 插件顺序：postcss-config-loader-plugin → UnifiedViteWeappTailwindcssPlugin
- rem2rpx: true 启用 rem 到 rpx 转换
- cssEntries 指向 src/app.css 确保 Tailwind 样式被处理

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
