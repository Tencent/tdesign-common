---
title: Masonry 瀑布流
description: 适用于图片、商品、社交媒体等展示内容的场景。
isComponent: true
usage: { title: '', description: '' }
spline: layout
---

### 固定宽度和自适应高度

默认类型，列宽固定、高度随内容自适应。通过 `strategy` 设置排布策略：`shortest` 优先放入最短列，`sequential` 按顺序轮流放入各列。

{{ fixed-width }}

### 固定宽度和固定高度

适用于所有项尺寸一致的场景。每项宽度由列数决定，高度可通过数据项的 `height` 指定，未指定时按实际渲染高度测量。

{{ fixed-both }}

### 自适应宽度和固定高度

高度固定、宽度随内容自适应，超出容器宽度时自动换行。高度可通过数据项的 `height` 指定，未指定时按实际渲染高度测量。

{{ fixed-height }}

### 动态宽高

适用于宽高动态变化的内容。每项宽度为列宽，可通过数据项的 `width`、`height` 指定宽高比，高度按比例缩放；未同时指定时按实际渲染高度测量。

{{ free-size }}
