---
title: 使用 Lucide Lab 或自定义图标 - Hono
description: 了解如何通过 Icon 组件在 Hono 应用程序中使用 Lucide Lab 或自定义图标。
---

# 使用 Lucide Lab 或自定义图标

[Lucide Lab](https://github.com/lucide-icons/lucide-lab) 收录了 Lucide 主图标库中没有的图标。

可以通过 `Icon` 组件使用这些图标。和普通的 Lucide 图标一样，你可以传入各种属性来调整图标的外观。

## 使用 `Icon` 组件 {#using-the-icon-component}

这会根据传入的 iconNode 创建一个图标，并渲染出 Lucide 图标组件。

```tsx
import { Icon } from '@lucide/hono';
import { burger, sausage } from '@lucide/lab';

const App = () => (
  <>
    <Icon iconNode={burger} />
    <Icon
      iconNode={sausage}
      color="red"
    />
  </>
);
```
