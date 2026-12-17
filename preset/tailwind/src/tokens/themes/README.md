# 主题层说明

Tokens 的颜色主题值只写在两份数据表里：

- `src/tokens/themes/semantic-colors.ts`
- `src/tokens/themes/primitive-colors.ts`

`src/tokens/themes/render.ts` 负责按主题渲染 CSS 块，`src/tokens/preflights/` 输出 `:root` 与暗色选择器下的 `--td-*` 变量。`getPreflights()` 是统一入口，也是 `dist-css/class-dark.css` 与 `dist-css/theme-dark.css` 的数据来源。

修改 token 后执行 `npm test` 验证。

Tailwind v4 的静态颜色 CSS 分两层：

- `src/semantic-colors.css` 为手写映射；
- `src/primitive-colors.css` 由 `scripts/generateV4PrimitiveColors.ts` 从上述数据表生成，不要手改。`npm run build:css` 会用 `--check` 校验其与数据表一致；需要重新生成时执行 `npm run gen:primitive-colors`。

Tailwind v4 的 `--color-*` 映射与 preflights 的 `--td-*` 变量表达同一套 token 值。修改 token 值时，需要同步更新对应文件并重新执行 `npm run build` 与 `npm test`。
