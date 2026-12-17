/** Theme names the colour layer is generated for. A third theme is out of scope. */
export const colorThemes = ['light', 'dark'] as const;

export type ColorTheme = (typeof colorThemes)[number];

/** One declaration: the token and the value this theme gives it. */
export type ColorEntry = readonly [token: string, value: string];

/** One group of declarations emitted together, separated by a blank line. */
export interface ColorBlock {
  /**
   * Comment body emitted above the token it is keyed by (wrapped in comment
   * markers). Keying by token keeps a comment inside a group — the mark colour
   * block explains both of its declarations from between them.
   */
  comments?: Readonly<Record<string, string>>;
  /** Declarations in output order; a token appears at most once per theme. */
  entries: readonly ColorEntry[];
}

/**
 * A colour layer as data: one ordered list of blocks per theme. Order, grouping,
 * comments and values live together, so a token cannot be listed without a
 * value. A token that keeps one value in every theme appears in the light
 * blocks only and is listed next to the layer as theme-invariant.
 */
export interface ColorLayerData {
  blocks: Readonly<Record<ColorTheme, readonly ColorBlock[]>>;
}
