---
title: 全局样式 - Hono
description: 了解如何在 Hono 应用程序中使用 CSS 或 Lucide 上下文提供者，为所有 Lucide 图标设置全局样式。
---

# 全局样式

你可以调整图标的[颜色](../basics/color.md)、[尺寸](../basics/sizing.md)和[描边宽度](../basics/stroke-width.md)。要为所有图标设置全局样式，可以使用 CSS 或上下文提供者。

我们推荐使用 CSS 设置全局样式，这是最简单直接的方式。不过，CSS 的优先级更高，会覆盖单个图标的 `size`、`color` 和 `strokeWidth` 等属性。如果还需要为单个图标设置这些属性，请使用 Lucide 上下文提供者。

## 上下文提供者 {#context-provider}

要通过上下文提供者设置全局样式，可以使用 `@lucide/hono` 包提供的 `LucideProvider` 组件。

```tsx
import { Hono } from 'hono';
import { LucideProvider, House } from '@lucide/hono';

const app = new Hono();

app.get('/', (c) => {
  return c.html(
    <LucideProvider
      color="red"
      size={48}
      strokeWidth={2}
    >
      <House />
    </LucideProvider>,
  );
});
```

这会将 `color`、`size` 和 `strokeWidth` 属性应用到 `LucideProvider` 下的所有子图标。

## 使用 CSS 设置样式 {#style-by-using-css}

使用 CSS 可以轻松设置图标的样式。

每个图标都有一个名为 `lucide` 的类。你可以在 CSS 文件中通过这个类名选中应用程序中使用的所有图标。

- 使用 CSS 的 [`color`](https://developer.mozilla.org/en-US/docs/Web/CSS/color) 属性可以更改图标的**颜色**。
- 使用 CSS 的 [`width`](https://developer.mozilla.org/en-US/docs/Web/CSS/width) 和 [`height`](https://developer.mozilla.org/en-US/docs/Web/CSS/height) 属性可以更改图标的**尺寸**。
- 使用 CSS 的 [`stroke-width`](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/stroke-width) 属性可以更改图标的**描边宽度**。

```css
.lucide {
  color: #ffadff;
  width: 56px;
  height: 56px;
  stroke-width: 1px;
}
```

### 非缩放描边 {#non-scaling-strokes}

要在全局范围内固定描边宽度，可以对子元素应用 `vector-effect: non-scaling-stroke` 这一 CSS 属性。这样无论图标尺寸如何变化，描边宽度都保持不变。详情请参阅[非缩放描边](../basics/stroke-width.md#non-scaling-strokes)。

```css
.lucide {
  width: 48px;
  height: 48px;
  stroke-width: 1.5;
}

.lucide * {
  vector-effect: non-scaling-stroke;
}
```
