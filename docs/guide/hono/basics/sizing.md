---
title: 尺寸 - Hono
description: 了解如何在 Hono 应用程序中使用 size 属性和 CSS 调整 Lucide 图标的尺寸。
---

# 尺寸

所有图标的默认尺寸为 `24px` × `24px`。你可以使用 `size` 属性和 CSS 调整尺寸。

## 使用 `size` 属性调整图标尺寸 {#adjusting-the-icon-size-using-the-size-prop}

```tsx
import { Landmark } from '@lucide/hono';

const Page = () => {
  return <Landmark size={64} />;
};
```

## 通过 CSS 调整图标尺寸 {#adjusting-the-icon-size-via-css}

可以使用 CSS 的 `width` 和 `height` 属性调整图标尺寸。

```tsx
import { Beer } from '@lucide/hono';
import { css, Style } from 'hono/css';

const beerIcon = css`
  width: 64px;
  height: 64px;
`;

const Page = () => {
  return (
    <>
      <Style />
      <Beer class={beerIcon} />
    </>
  );
};
```

### 根据字号动态调整图标尺寸 {#dynamically-change-the-icon-size-based-on-the-font-size}

使用 `em` 单位即可根据字号调整图标的尺寸。有关 `em` 单位的更多信息，请参阅[这篇 MDN 文章](https://developer.mozilla.org/en-US/docs/Web/CSS/font-size#ems)。

::: code-group

```css [icon.css]
.my-icon {
  /* Icon size will relative to font-size of .text-wrapper */
  width: 1em;
  height: 1em;
}

.text-wrapper {
  font-size: 96px;

  /* layout stuff */
  display: flex;
  gap: 0.25em;
  align-items: center;
}
```

```tsx [page.tsx]
import { Star } from '@lucide/hono';

const Page = () => {
  return (
    <div class="text-wrapper">
      <Star class="my-icon" />
      <div>Yes</div>
    </div>
  );
};
```

:::

### 使用 Tailwind 调整尺寸 {#resizing-with-tailwind}

可以使用 `size-*` 工具类调整图标尺寸。有关 `size-*` 工具类的更多信息，请参阅 [Tailwind 文档](https://tailwindcss.com/docs/width#setting-both-width-and-height)。

```tsx
import { PartyPopper } from '@lucide/hono';

const Page = () => {
  return <PartyPopper class="size-24" />;
};
```
