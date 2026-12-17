# @tdesign/preset-tailwind

TDesign 设计系统的 Tailwind CSS preset，内置 TDesign design tokens（颜色、圆角、阴影、字号、断点）与 Tailwind v4 CSS 主题。

## 安装

```bash
npm i @tdesign/preset-tailwind
# or
pnpm i @tdesign/preset-tailwind
```

## 使用

### Tailwind CSS v4

在入口 CSS 中引入：

```css
@import 'tailwindcss';
@import '@tdesign/preset-tailwind';
```

也可以使用显式子路径：

```css
@import '@tdesign/preset-tailwind/v4.css';
```

默认暗色选择器为 `.dark` class，组件内可通过 `dark:` 与 `layer-td:` / `layer-td1:`…`layer-td9:` 变体使用；如需改用属性选择器，可在引入后重新声明：

```css
@custom-variant dark (&:where([data-theme='dark'], [data-theme='dark'] *));
```

### 内置 tokens 与 CSS 变量

包内完整内置了 TDesign tokens（`src/tokens`），常用导出：

```ts
import { borderRadius, breakpoints, colors, fontSizeList, getPreflights, shadows } from '@tdesign/preset-tailwind';
```

`getPreflights()` 生成 `--td-*` CSS 变量（含亮色与暗色），也可直接引入预生成的 CSS：

```css
/* .dark 选择器，与默认 dark variant 对应 */
@import '@tdesign/preset-tailwind/class-dark.css';

/* [theme-mode='dark'] 选择器 */
@import '@tdesign/preset-tailwind/theme-dark.css';
```

覆盖 token 时，请在引入样式之后声明同名 CSS 变量。Tailwind v4 主题（`theme.css` 及工具类）消费的是 `--color-*`（值为完整颜色）；`--td-*`（通道三元组）仅用于 `getPreflights()` 与 `class-dark.css` / `theme-dark.css` 这套，两套按需分别覆盖。

Tailwind v4 主题覆盖品牌色：

```css
:root {
  --color-brand-7: rgb(0 82 217);
}

.dark {
  --color-brand-8: rgb(69 130 230);
}
```

`--td-*` 变量（`getPreflights()` / 预生成 CSS）覆盖品牌色：

```css
:root {
  --td-brand-7: 0 82 217;
}

.dark {
  --td-brand-8: 69 130 230;
}
```

## 开发

在仓库根目录执行 `pnpm install` 安装 workspace 依赖（根目录 `npm install` 不会安装子包），再进入 `preset/tailwind` 执行：

```bash
npm run build
npm test
npm run lint:tsc
```

- `build` 生成 `dist` 与 `dist-css`（`class-dark.css`、`theme-dark.css`）；`npm pack` / `npm publish` 通过 `prepack` 自动执行构建。
- `test` 运行 token 与 preflight 单元测试。
- 说明：多主题覆盖度 lint（原 `theme-coverage`）按项目决定不随包迁移；当前 token 变更频率低，后续如做多主题支持再补充。
