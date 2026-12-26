---
title: 颜色 - Hono
description: 了解如何在 Hono 应用程序中使用 color 属性和 CSS 自定义 Lucide 图标的颜色。
---

# 颜色

所有图标的默认颜色值都是 `currentColor`。这个关键字使用元素文本的 `color` 计算值作为图标颜色。

在 [MDN 上详细了解 `currentColor`](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value#currentcolor_keyword)。

## 使用 `color` 属性调整颜色 {#adjust-the-color-using-the-color-prop}

可以通过向元素传入 color 属性来调整颜色。

```tsx
import { Smile } from '@lucide/hono';

const Page = () => {
  return <Smile color="#3e9392" />;
};
```

## 使用父元素的文本颜色 {#using-parent-elements-text-color-value}

由于 Lucide 图标的颜色使用 `currentColor`，图标的颜色取决于元素的 `color` 计算值，也可以继承自父元素。

例如，如果父元素的颜色值是 `#fff`，且其中一个子元素是 Lucide 图标，则该图标会渲染为 `#fff`。这是浏览器的原生行为。

```tsx
import { ThumbsUp } from '@lucide/hono';

const LikeButton = () => {
  return (
    <button style={{ color: '#fff' }}>
      <ThumbsUp />
      Like
    </button>
  );
};
```
