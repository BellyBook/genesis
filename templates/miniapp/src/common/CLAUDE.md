# common/

> L2 | 父级: src/CLAUDE.md

## 职责

公共代码模块，存放跨页面复用的 hooks、组件、工具函数、常量

## 成员清单

### hooks/

- `useLayout.ts`: 布局信息 Hook，获取状态栏、导航栏、TabBar、安全区域、胶囊按钮、屏幕尺寸等
- `index.ts`: hooks 聚合导出入口

### components/

- `CCScaffold.tsx`: 页面骨架组件，提供固定顶栏/底栏/可滚动内容区的统一布局
- `CCNavBar.tsx`: 导航栏组件，自适应状态栏，支持返回按钮、标题、右侧自定义内容
- `index.ts`: components 聚合导出入口

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
