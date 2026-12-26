---
title: 开始使用 - Hono
description: 本指南将帮助你在 Hono 项目中开始使用 Lucide。
---

<script setup>
import OverviewLink from '../../.vitepress/theme/components/base/OverviewLink.vue'
import OverviewLinkGrid from '../../.vitepress/theme/components/base/OverviewLinkGrid.vue'
import { honoSidebar } from '../../.vitepress/sidebar/hono'
</script>

# 开始使用

本指南将帮助你在 Hono 项目中开始使用 Lucide。请确保你已经创建了[启用 JSX](https://hono.dev/docs/guides/jsx#settings)的 Hono 项目。如果还没有，可以运行 `npm create hono@latest` 创建一个。

## 安装 {#installation}

::: code-group

```sh [pnpm]
pnpm add @lucide/hono
```

```sh [yarn]
yarn add @lucide/hono
```

```sh [npm]
npm install @lucide/hono
```

```sh [bun]
bun add @lucide/hono
```

:::

## 导入你的第一个图标 {#importing-your-first-icon}

Lucide 使用 ES 模块构建，因此完全支持 tree-shaking。

每个图标都可以作为 Hono JSX 组件导入，并渲染为内联 SVG 元素。这样，最终的构建产物只包含项目中导入的图标，其余图标都会通过 tree-shaking 移除。

```tsx
import { Hono } from 'hono';
import { Camera } from '@lucide/hono';

const app = new Hono();

app.get('/', (c) => {
  return c.html(<Camera />);
});

export default app;
```

## 属性 {#props}

要自定义图标的外观，可以使用以下属性：

| 名称               | 类型      | 默认值       |
| ------------------ | --------- | ------------ |
| `size`             | _number_  | 24           |
| `color`            | _string_  | currentColor |
| `strokeWidth`      | _number_  | 2            |
| `nonScalingStroke` | _boolean_ | false        |

由于图标渲染为 SVG 元素，所以所有标准 SVG 属性也都可以作为组件属性传入。请参阅 [MDN](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/Presentation) 上的 SVG 呈现属性列表。

```tsx
import { Camera } from '@lucide/hono';

const Page = () => {
  return (
    <Camera
      size={48}
      color="red"
      strokeWidth={1}
    />
  );
};
```

要查看更多关于属性用法的示例和细节，请继续阅读本指南：

<OverviewLinkGrid>
  <OverviewLink v-for="item in honoSidebar[1].items" :key="item.link" :href="item.link" :title="item.text" :desc="item.desc"/>
</OverviewLinkGrid>
