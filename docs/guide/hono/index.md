---
title: 适用于 Hono 的 Lucide
description: 了解如何在 Hono 应用程序中通过 Hono JSX 使用 Lucide 图标。
nextPage:
  - getting-started
---

<script setup>
import OverviewLink from '../../.vitepress/theme/components/base/OverviewLink.vue'
import OverviewLinkGrid from '../../.vitepress/theme/components/base/OverviewLinkGrid.vue'
import { honoSidebar } from '../../.vitepress/sidebar/hono'
</script>

<!--@include: ../../../docs/images/package-logos/lucide-hono.svg -->

# 适用于 Hono 的 Lucide

Lucide 为 [Hono JSX](https://hono.dev/docs/guides/jsx) 提供了图标组件库。每个图标都是一个渲染内联 SVG 元素的 Hono JSX 组件，因此无论使用 Hono 支持的哪种运行时，图标都会包含在 Hono 应用程序发送的 HTML 中。

功能列表：

- **易于使用**：将图标作为 Hono JSX 组件导入，直接在 `c.html()` 或任意 Hono JSX 组件中使用。
- **可自定义**：通过组件属性调整尺寸、颜色等。
- **支持 tree-shaking**：最终的构建产物只包含你用到的图标。
- **支持 TypeScript**：组件具有完整的类型定义，开发体验更好。

## 概览 {#overview}

<OverviewLinkGrid>
  <OverviewLink v-for="item in honoSidebar[0].items.slice(1)" :key="item.link" :href="item.link" :title="item.text" :desc="item.desc"/>
</OverviewLinkGrid>

### 基础 {#basics}
{{''}}

<OverviewLinkGrid>
  <OverviewLink v-for="item in honoSidebar[1].items" :key="item.link" :href="item.link" :title="item.text" :desc="item.desc"/>
</OverviewLinkGrid>

### 进阶 {#advanced}
{{''}}

<OverviewLinkGrid>
  <OverviewLink v-for="item in honoSidebar[2].items" :key="item.link" :href="item.link" :title="item.text" :desc="item.desc"/>
</OverviewLinkGrid>

### 资源 {#resources}
{{''}}

<OverviewLinkGrid>
  <OverviewLink v-for="item in honoSidebar[3].items" :key="item.link" :href="item.link" :title="item.text" :desc="item.desc"/>
</OverviewLinkGrid>
