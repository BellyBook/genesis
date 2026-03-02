# src/components/ui/
> L2 | 父级: /CLAUDE.md

## 职责
shadcn/ui 组件库 + 微拟物光影质感升级

## 设计系统约束
- 所有颜色必须使用 CSS 变量（--color-*）
- 所有 UI 组件必须基于 shadcn/ui
- 禁止硬编码样式值
- 微拟物语言：渐变背景 + 三层阴影 + 大圆角

## 成员清单
- button.tsx: Button 按钮，渐变背景 + 立体阴影，支持 variant/size/isLoading
- card.tsx: Card 卡片，elevated/inset 两种变体，凸起/内凹效果
- input.tsx: Input 输入框，内凹阴影效果
- badge.tsx: Badge 徽章，渐变背景 + 光影

## 设计公式
```css
/* 凸起元素 */
box-shadow: 0 4px 12px color-mix(...), inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -1px 0 rgba(0,0,0,0.1);

/* 内凹元素 */
box-shadow: inset 0 2px 4px rgba(0,0,0,0.15), inset 0 -1px 0 rgba(255,255,255,0.03);
```

## 圆角规范
- sm: 12px (rounded-xl)
- default: 16px (rounded-2xl)
- lg: 24px (rounded-3xl)

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
