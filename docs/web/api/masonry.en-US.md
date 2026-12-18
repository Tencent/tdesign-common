---
title: Masonry
description: Suitable for scenarios involving the display of content such as images, products, or social media posts.
isComponent: true
usage: { title: '', description: '' }
spline: layout
---

### Fixed width & adaptive height

Default type, fixed column width, height adapts to content. Set the distribution strategy via `strategy`: `shortest` prioritizes placing items in the shortest column, `sequential` distributes them in turn across columns in order.

{{ fixed-width }}

### Fixed width & fixed height

Applicable to scenarios where all items have uniform dimensions. The width of each item is determined by the number of columns, while the height can be specified via the `height` property of the data item. If unspecified, it will be measured based on the actual rendered height.

{{ fixed-both }}

### Adaptive width & fixed height

Fixed height, adaptive width based on content, with automatic line wrapping when exceeding container width. The height can be specified via the `height` property of data items; if unspecified, it is measured by the actual rendered height.

{{ fixed-height }}

### Dynamic width & height

Suitable for content with dynamically changing width and height. Each item's width is the column width, and the aspect ratio can be specified via the `width` and `height` of the data item, with height scaled proportionally. If not specified simultaneously, the actual rendered height is measured.

{{ free-size }}
