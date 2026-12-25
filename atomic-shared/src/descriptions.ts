import type { TdSizeEnum } from './types.js';

export interface TdDescriptionsItemPropsBase<T = unknown> {
  /** 描述项内容（可被 default slot 覆盖） */
  content?: string | T;
  /** 描述项标签 */
  label?: string | T;
  /** 占用的宽度数量（仅 layout=horizontal 生效） @default 1 */
  span?: number;
}

export interface TdDescriptionsPropsBase<T = unknown> {
  /** 是否带边框 @default false */
  bordered?: boolean;
  /** 字段名右侧是否携带冒号 @default false */
  colon?: boolean;
  /** 冒号字符 @default '：' */
  colonText?: string;
  /** 一行 DescriptionsItem 的数量 @default 2 */
  column?: number;
  /** 描述项排列方向 @default 'horizontal' */
  itemLayout?: 'horizontal' | 'vertical';
  /** 描述项列表（数据驱动，优先级高于 slot） */
  items?: Array<TdDescriptionsItemPropsBase<T>>;
  /** 排列方向 @default 'horizontal' */
  layout?: 'horizontal' | 'vertical';
  /** 组件尺寸 @default 'medium' */
  size?: TdSizeEnum;
  /** Grid 列宽算法 @default 'fixed' */
  tableLayout?: 'fixed' | 'auto';
  /** 标题（支持 string / TNode / title slot） */
  title?: string | T;
}
