---
title: 描边宽度 - Hono
description: 了解如何在 Hono 应用程序中使用 strokeWidth 和 nonScalingStroke 属性自定义 Lucide 图标的描边宽度。
---

# 描边宽度

所有图标都使用带描边的 SVG 元素设计，默认描边宽度为 `2px`。

可以调整 `strokeWidth` 来改变图标的外观。

## 使用 `strokeWidth` 属性调整描边宽度 {#adjusting-stroke-width-with-strokewidth-prop}

```tsx
import { FolderLock } from '@lucide/hono';

const Page = () => {
  return <FolderLock strokeWidth={1} />;
};
```

## 非缩放描边 {#non-scaling-strokes}

调整 `size` 属性时，描边宽度会随图标尺寸一起变化，这是 SVG 的默认行为。使用 `nonScalingStroke` 属性可以改变这种行为，让描边宽度始终保持不变。

也就是说，启用 `nonScalingStroke` 后，即使将图标的 `size` 设置为 `48px`，屏幕上的 `strokeWidth` 仍为 `2px`。

请注意，`2px` 是 Lucide 图标的默认描边宽度，你可以将它调整为任意尺寸。

<!--@include: ../../../images/non-scaling-stroke-compare.svg -->

### 使用 `nonScalingStroke` 属性调整描边宽度 {#adjusting-stroke-width-with-nonscalingstroke-prop}

将 `nonScalingStroke` 设置为 `true` 即可让描边不随图标缩放。

```tsx
import { RollerCoaster } from '@lucide/hono';

const Page = () => {
  return (
    <RollerCoaster
      size={96}
      nonScalingStroke
    />
  );
};
```
