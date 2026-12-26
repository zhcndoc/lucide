---
title: 无障碍性 - Hono
description: 应用程序中无障碍图标的最佳实践。
---

<script setup>
import OverviewLink from '~/.vitepress/theme/components/base/OverviewLink.vue'
</script>

# 无障碍性

Lucide 图标默认带有 `aria-hidden="true"`。在几乎所有情况下，这正是你想要的。

## 图标应该具有无障碍性吗？ {#should-icons-be-accessible}

大多数时候，图标仅用于装饰或强化视觉提示。如果辅助技术也能识别装饰性图标，屏幕阅读器用户就可能听到不必要的信息。

如需深入了解这一点，以及如何在应用程序中以无障碍方式使用图标的其他最佳实践，请参阅我们的无障碍性详细指南：

<OverviewLink href="/how-to/accessibility" title="无障碍图标" desc="在应用程序中实现无障碍图标的最佳实践。"/>

只有当图标**本身传达了关键信息**时，才应让辅助技术识别它。下面将介绍在 Hono 中的具体做法。

## 使图标具有无障碍性 {#making-an-icon-accessible}

要让辅助技术识别图标，请向图标组件传入 `aria-label` 属性，或者将 `title` 元素作为子元素传入并通过 `role="img"` 和 `aria-labelledby` 引用它，为图标提供无障碍名称。

传入 `aria-*`、`role` 或 `title` 属性会移除 `aria-hidden` 属性，使屏幕阅读器能够识别图标。仅添加 `title` 子元素无法达到这个效果，缺少上述属性时，图标依然会被隐藏。

```tsx
<House role="img" aria-labelledby="house-title">
  <title id="house-title">This is my house</title>
</House>

// or

<House aria-label="This is my house" />
```

选择标签时，请结合应用程序的使用场景，清楚地描述图标的含义或它所代表的操作。

## 无障碍图标按钮 {#accessible-icon-buttons}

当图标在按钮内部使用时，无障碍标签通常应应用于按钮本身，而不是图标。

```tsx
<button aria-label="Go to home">
  <House />
</button>
```

这样可以确保辅助技术描述的是可交互元素，而非元素内部的装饰性图形。
