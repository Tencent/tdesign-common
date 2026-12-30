import type { LiteralUnion, TdSizeEnum } from './types.js';

const standardSizes: ReadonlySet<TdSizeEnum> = new Set(['small', 'medium', 'large']);

export const isCustomAvatarSize = (size: string): boolean => !standardSizes.has(size as TdSizeEnum);

export type TdShapeEnum = 'circle' | 'round';

export type TdCascadingValue = 'left-up' | 'right-up';

export type TdAvatarImageReferrerPolicy =
  | ''
  | 'no-referrer'
  | 'no-referrer-when-downgrade'
  | 'origin'
  | 'origin-when-cross-origin'
  | 'same-origin'
  | 'strict-origin'
  | 'strict-origin-when-cross-origin'
  | 'unsafe-url';

export interface TdAvatarImagePropsBase {
  /**
   * 头像图片替换文本
   */
  alt?: string;
  /**
   * Referrer 策略，等同原生 referrerpolicy
   * @default 'strict-origin-when-cross-origin'
   */
  referrerpolicy?: TdAvatarImageReferrerPolicy;
  /**
   * 图片填充模式，等同原生 object-fit
   */
  fit?: string;
  /**
   * 图片位置，等同原生 object-position
   */
  position?: string;
}

export interface TdAvatarContextBase {
  /**
   * 头像替换文本，仅当图片加载失败时有效
   * @default ''
   */
  alt?: string;
  /**
   * 图片加载失败时触发
   */
  onError?: <T extends Event>(context: { e: T }) => void;
}

export interface TdAvatarRootContextBase extends TdAvatarContextBase {
  /**
   * 透传至图片元素支持的属性子集
   */
  imageProps?: TdAvatarImagePropsBase;
  /**
   * 加载失败时隐藏
   */
  hideOnFailed: boolean;
  /**
   * 是否在加载失败时隐藏图片
   * @default false
   */
  hideOnLoadFailed: boolean;
}

export interface TdAvatarImageBase {
  /**
   * 图片地址
   * @default ''
   */
  image?: string;
  /**
   * 加载失败时隐藏图片
   * @default false
   */
  hideOnLoadFailed?: boolean;
  /**
   * 透传至图片元素支持的属性子集（与 legacy ImageProps 同名对齐）
   */
  imageProps?: TdAvatarImagePropsBase;
}

export interface TdAvatarRootPropsBase extends TdAvatarContextBase, TdAvatarImageBase {
  /**
   * 形状
   * @default 'circle'
   */
  shape?: TdShapeEnum;
  /**
   * 尺寸
   * 示例值：small/medium/large/24px/38px 等。优先级高于 AvatarGroup.size
   * Avatar 单独存在时，默认值为 md。如果父组件存在 AvatarGroup，默认值便由 AvatarGroup.size 决定
   * @default 'md'
   */
  size?: LiteralUnion<TdSizeEnum, string>;
}

export interface TdAvatarPropsBase<T> extends TdAvatarRootPropsBase {
  /**
   * 子元素内容
   */
  content?: string | T;
  /**
   * 子元素内容，同 content
   */
  default?: string | T;
  /**
   * 图标
   */
  icon?: T;
}

export interface TdAvatarGroupContextBase {
  /**
   * 尺寸，示例值：small/medium/large/24px/38px 等。优先级低于 Avatar.size
   */
  size?: LiteralUnion<TdSizeEnum, string>;
}

export interface TdAvatarGroupPropsBase<T> extends TdAvatarGroupContextBase {
  /**
   * 能够同时显示的最多头像数量
   * @default 0
   */
  max?: number;
  /**
   * 头像数量超出时，会出现一个头像折叠元素。该元素内容可自定义。默认为 `+N`。示例：`+5`，`...`, `更多`
   */
  collapseAvatar?: string | T;
  /**
   * 图片之间的层叠关系，可选值：左侧图片在上和右侧图片在上
   * @default 'right-up'
   */
  cascading?: TdCascadingValue;
}
