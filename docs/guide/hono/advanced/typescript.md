---
title: TypeScript - Hono
description: 了解 `@lucide/hono` 包导出的各种类型，以及如何在 Hono 应用程序中使用它们。
---

# TypeScript

以下是 `@lucide/hono` 包导出的类型。在 TypeScript Hono 项目中使用 Lucide 图标时，你可以用它们为组件指定类型。

## `LucideProps`

导出所有可以传给图标组件的属性，以及其他 SVG 属性，详见 [MDN 上的 SVG 呈现属性](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/Presentation)。

```ts
interface LucideProps {
  size?: number | string;
  color?: string;
  strokeWidth?: number | string;
  nonScalingStroke?: boolean;
  [key: string]: any; // Any other SVG attributes
}
```

### 使用 `LucideProps` {#using-lucideprops}

你可以使用 `LucideProps` 接口为自定义图标组件指定类型，也可以在需要处理图标属性时使用它。

```tsx
import { Camera, type LucideProps } from '@lucide/hono';

const WrapIcon = (props: LucideProps) => {
  return <Camera {...props} />;
};

export default WrapIcon;
```

## `LucideIcon`

表示单个图标组件的类型。

```ts
import type { FC } from 'hono/jsx';

type LucideIcon = FC<LucideProps>;
```

### 使用 `LucideIcon` {#using-lucideicon}

需要直接操作图标组件时，可以使用 `LucideIcon` 类型。

```tsx
import { House, Library, Cog, type LucideIcon } from '@lucide/hono';

type MenuItem = {
  name: string;
  href: string;
  icon: LucideIcon;
};

const menuItems: MenuItem[] = [
  { name: 'Home', href: '/', icon: House },
  { name: 'Blog', href: '/blog', icon: Library },
  { name: 'Projects', href: '/projects', icon: Cog },
];

const Menu = () => (
  <nav>
    {menuItems.map((item) => (
      <a href={item.href}>
        <item.icon />
        <span>{item.name}</span>
      </a>
    ))}
  </nav>
);
```

## `LucideIconNode`

表示图标原始 SVG 结构的类型。这是一个数组，包含渲染图标所需的 SVG 元素及其属性。应用程序代码通常不会直接用到它，但在使用自定义图标或 Lucide Lab 等进阶场景中会很有用。

```ts
type LucideIconNode = [elementName: string, attrs: Record<string, any>];
```

### 使用 `LucideIconNode` {#using-lucideiconnode}

需要直接操作图标的原始 SVG 结构时，可以使用 `LucideIconNode` 类型。

```tsx
import { Icon, type LucideIconNode } from '@lucide/hono';

const customIcon: LucideIconNode[] = [
  ['circle', { cx: 12, cy: 12, r: 10 }],
  ['line', { x1: 12, y1: 8, x2: 12, y2: 12 }],
  ['line', { x1: 12, y1: 16, x2: 12, y2: 16 }],
];

const MyIcon = () => {
  return (
    <Icon
      iconNode={customIcon}
      size={24}
      color="blue"
    />
  );
};
```
