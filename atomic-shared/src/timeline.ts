export type TdTimelineLayout = 'horizontal' | 'vertical';

export type TdTimelineMode = 'alternate' | 'same';

export type TdTimelineTheme = 'default' | 'dot';

export type TdTimelineLabelAlign = 'left' | 'right' | 'alternate' | 'top' | 'bottom';

export type TdTimelineDotColor = 'primary' | 'warning' | 'error' | 'default' | 'success' | string;

export interface TdTimelinePropsBase {
  labelAlign?: TdTimelineLabelAlign;
  layout?: TdTimelineLayout;
  mode?: TdTimelineMode;
  reverse?: boolean;
  theme?: TdTimelineTheme;
}

export interface TdTimelineItemPropsBase<T = unknown> {
  content?: string | T;
  dot?: T;
  dotColor?: TdTimelineDotColor;
  label?: string | T;
  labelAlign?: 'left' | 'right' | 'top' | 'bottom';
  loading?: boolean;
  onClick?: (context: { e: MouseEvent; item: TdTimelineItemPropsBase<T> }) => void;
}

export interface TdTimelineRootContextBase {
  layout: TdTimelineLayout;
  mode: TdTimelineMode;
  reverse: boolean;
  theme: TdTimelineTheme;
  labelAlign: TdTimelineLabelAlign;
}

export const defaultDotColors = ['primary', 'warning', 'error', 'default', 'success'] as const;

const verticalAligns = ['left', 'right'] as const;
const horizontalAligns = ['top', 'bottom'] as const;

/**
 * Resolves `labelAlign` against the axis the layout actually has. A value meant
 * for the other axis is remapped by position — `left`/`top` and `right`/`bottom`
 * are the same side — so `labelAlign='right'` puts the label below a horizontal
 * timeline rather than silently falling back to the first side.
 */
export function resolveTimelineLabelAlign(
  labelAlign: TdTimelineLabelAlign | undefined,
  layout: TdTimelineLayout
): TdTimelineLabelAlign {
  if (!labelAlign) return layout === 'vertical' ? 'left' : 'top';
  const [foreign, native] =
    layout === 'vertical' ? [horizontalAligns, verticalAligns] : [verticalAligns, horizontalAligns];
  const index = (foreign as readonly string[]).indexOf(labelAlign);
  return index === -1 ? labelAlign : native[index];
}
