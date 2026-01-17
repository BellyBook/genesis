# Taro 4.x + React + Tailwind CSS v4 小程序

> 基于 Taro 4.x 构建跨端小程序，支持微信、支付宝、抖音等多平台

## 技术栈

- **Taro 4.x**: 跨端小程序开发框架
- **React 18**: 前端框架
- **Tailwind CSS v4**: 原子化 CSS 框架
- **Vite**: 构建工具
- **weapp-tailwindcss**: 小程序 Tailwind 适配插件

---

## 一、项目初始化

### 使用 Taro CLI 创建项目

```bash
bunx @tarojs/cli init {项目名} \
  --description "{项目名}" \
  --framework React \
  --typescript \
  --no-build-es5 \
  --npm Npm \
  --css None \
  --compiler Vite \
  --template-source github \
  --template default
```

---

## 二、Tailwind CSS v4 集成

### 1. 安装依赖

```bash
cd {项目名}
bun add -D tailwindcss @tailwindcss/postcss postcss weapp-tailwindcss
```

### 2. 配置 package.json

在 `scripts` 中添加：

```json
{
  "scripts": {
    "postinstall": "weapp-tw patch"
  }
}
```

> **重要**：该脚本用于 patch Tailwind CSS v4 以支持 `rpx` 单位

### 3. 执行 patch

```bash
bun run postinstall
```

### 4. 配置 Vite 插件

修改 `config/index.js`：

```javascript
import { defineConfig } from "@tarojs/cli";
import { UnifiedViteWeappTailwindcssPlugin } from "weapp-tailwindcss/vite";
import tailwindcss from "@tailwindcss/postcss";
import path from "node:path";

export default defineConfig(async (merge, { command, mode }) => {
  const baseConfig = {
    // ... 其他配置

    compiler: {
      type: "vite",
      vitePlugins: [
        {
          name: "postcss-config-loader-plugin",
          config(config) {
            if (typeof config.css?.postcss === "object") {
              config.css?.postcss.plugins?.unshift(tailwindcss());
            }
          },
        },
        UnifiedViteWeappTailwindcssPlugin({
          rem2rpx: true,
          cssEntries: [path.resolve(__dirname, "../src/app.css")],
        }),
      ],
    },
  };

  // ... 环境配置
});
```

### 5. 引入 Tailwind 样式

修改 `src/app.css`：

```css
@import "tailwindcss";
```

---

## 三、tweakcn 主题系统集成

> [tweakcn](https://tweakcn.com) 是 shadcn/ui 风格的主题生成器，提供语义化设计令牌

将模板文件内容写入 `src/app.css`（完整替换）：

**模板位置**：`~/.claude/skills/genesis/templates/web-react/src/app.css`

---

## 四、功能依赖安装

### 图标库

```bash
bun add lucide-react
```

### 样式工具

```bash
bun add clsx
```

---

## 五、清理与替换

### 1. 删除无用 CSS 文件

```bash
rm src/pages/index/index.css
```

### 2. 删除页面配置文件

```bash
rm src/pages/index/index.config.ts
```

### 3. 删除 stylelint 配置文件

```bash
rm stylelint.config.mjs
```

### 4. 移除 stylelint 依赖

```bash
bun remove stylelint stylelint-config-standard
```

### 5. 替换应用配置（整个文件内容完整替换)

将模板文件内容写入项目目录的 `src/app.config.ts`（完整替换）：

**模板位置**：`~/.claude/skills/genesis/templates/web-react/src/app.config.ts`

### 6. 替换首页（整个文件内容完整替换)

将模板文件内容写入项目目录的 `src/pages/index/index.tsx`（完整替换）：

**模板位置**：`~/.claude/skills/genesis/templates/web-react/src/pages/index/index.tsx`

### 7. 复制公共模块 （整个文件夹完整复制过去)

将模板目录内容复制到项目目录的 `src/common/`（完整复制）：

**模板位置**：`~/.claude/skills/genesis/templates/web-react/src/common/`

---

## 六、初始化完成检查

### 步骤确认

- [ ] 一、项目初始化 — Taro CLI 创建项目
- [ ] 二、Tailwind CSS v4 集成 — 安装依赖、配置 Vite 插件
- [ ] 三、tweakcn 主题系统集成 — 替换 app.css
- [ ] 四、功能依赖安装 — Vite 升级、lucide-react、clsx
- [ ] 五、清理与替换 — 删除无用文件、替换配置、复制公共模块

### 效果验证

- [ ] `bun run dev:weapp` 启动成功
- [ ] Tailwind CSS 类名生效
- [ ] tweakcn 主题色彩正确显示
- [ ] 深色模式切换正常（添加 `.dark` 类到 `page` 元素）
- [ ] 构建 L1/L2/L3 分形文档体系

---

## 参考资源

- [Taro 官方文档](https://taro-docs.jd.com/)
- [weapp-tailwindcss 文档](https://weapp-tw.icebreaker.top/)
- [Tailwind CSS v4 文档](https://tailwindcss.com/docs)
- [tweakcn 主题生成器](https://tweakcn.com) - shadcn/ui 风格主题系统

等待下一步指令。
