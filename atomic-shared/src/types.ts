export type TdSizeEnum = 'small' | 'medium' | 'large';

export type AttachNode = string | HTMLElement | (() => Element | null);

/**
 * 在原始类型里保留字面量的补全信息：既保住预设字面量的自动补全，又允许任意字符串。
 * 来源：type-fest v6.0.0 / CC0-1.0 / source/literal-union.d.ts（`Primitive` 已内联）
 */
export type LiteralUnion<LiteralType, BaseType extends null | undefined | string | number | boolean | symbol | bigint> =
  LiteralType | (BaseType & Record<never, never>);
