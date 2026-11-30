---
description: 了解如何在项目中使用 Lucide 图标的 SVG 精灵，包括基本用法和内联选项。
---
<script setup>
import Sandpack from '~/.vitepress/theme/components/editors/Sandpack.vue'
</script>
# 使用 SVG 精灵

了解如何在项目中使用 Lucide 图标的 SVG 精灵，包括基本用法和内联选项。

SVG 精灵以内联方式使用，将它放入页面后通过 `<use>` 元素引用图标。
您可能还需要一个额外的 SVG 加载器来处理项目中的 node_modules 导入。查看我们的 [codesandbox 示例](https://codesandbox.io/s/using-the-svg-sprite-lz1kk) 以获取工作示例。

要使用精灵，请将它内联并通过 `<use>` 引用图标，如下所示。

## 内联用法

您也可以使用 `<use>` 元素内联使用精灵。这允许您直接将 CSS 样式应用于 SVG 元素。

::: sandpack {template=vanilla showTabs=false editorHeight=480 editorWidthPercentage=60 dependencies="lucide-static"}

```html /index.html [active]
<!DOCTYPE html>
<html>
  <body>
    <svg
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <use href="#alarm-clock-check" />
    </svg>

    <div id="sprite" style="display: none;"></div>

    <script src="index.js"></script>
  </body>
</html>
```

```js /index.js
import "./styles.css";
import sprite from "lucide-static/sprite.svg";

document.getElementById('sprite').innerHTML = sprite;
```

:::

## 使用 CSS 辅助类内联

如果您愿意，可以使用 CSS 来保存您的基础 SVG 属性：

::: sandpack {template=vanilla editorHeight=320 editorWidthPercentage=60 dependencies="lucide-static"}

```css /icon.css [active]
.lucide-icon {
  width: 24px;
  height: 24px;
  stroke: currentColor;
  fill: none;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
```

```html /index.html
<!DOCTYPE html>
<html>
  <body>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="lucide-icon"
    >
      <use href="#alarm-clock-check" />
    </svg>

    <div id="sprite" style="display: none;"></div>

    <script src="index.js"></script>
  </body>
</html>
```

```js /index.js
import "./styles.css";
import "./icon.css";
import sprite from "lucide-static/sprite.svg";

document.getElementById('sprite').innerHTML = sprite;
```
:::
