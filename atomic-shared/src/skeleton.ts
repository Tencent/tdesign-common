import { isNumber } from './es-toolkit.js';

/**
 * 骨架屏行列布局中单个列的配置对象
 */
export interface SkeletonRowColObj<T = unknown> {
  /** 列类型 */
  type?: 'rect' | 'circle' | 'text';
  /** 宽度 */
  width?: string;
  /** 高度 */
  height?: string;
  /** 尺寸（同时设置宽高，用于 circle 等） */
  size?: string;
  /** 外边距 */
  margin?: string;
  /** 右外边距 */
  marginRight?: string;
  /** 左外边距 */
  marginLeft?: string;
  /** 背景 */
  background?: string;
  /** 背景色 */
  backgroundColor?: string;
  /** 自定义内容 */
  content?: string | T;
}

export interface TdSkeletonPropsBase<T = unknown> {
  /**
   * 动画效果
   * @default 'gradient'
   */
  animation?: 'gradient' | 'flashed' | 'none';
  /**
   * 子节点，加载完成后展示的内容，同 content
   */
  children?: T;
  /**
   * 加载完成后展示的内容，同 default slot
   */
  content?: string | T;
  /**
   * 延迟显示加载效果的时间，防止快速请求引起的闪烁，单位：毫秒
   * @default 0
   */
  delay?: number;
  /**
   * 是否为加载状态，true 显示骨架图，false 显示 content/default slot
   * @default true
   */
  loading?: boolean;
  /**
   * 高级自定义行列布局配置
   * 数组项支持：
   * - 数字：表示该行的列数，默认类型为 text
   * - 对象：单列配置 { type?, width?, height?, size? }
   * - 数组：多列配置，数组中每项为列配置对象
   * @example [1, { width: '70%' }, [{ type: 'circle' }, { type: 'text', height: '32px' }]]
   */
  rowCol?: Array<number | SkeletonRowColObj<T> | Array<SkeletonRowColObj<T>>>;
  /**
   * 快捷主题风格
   * @default 'text'
   */
  theme?: 'text' | 'avatar' | 'paragraph' | 'avatar-text' | 'tab' | 'article';
}

/** 行列布局中单行的列配置项 */
export type TdSkeletonRowColItem<T = unknown> = number | SkeletonRowColObj<T>;

/** 行列布局配置 */
export type TdSkeletonRowCol<T = unknown> = Array<TdSkeletonRowColItem<T> | TdSkeletonRowColItem<T>[]>;

/** 可提取为 inline style 的属性名 */
const styleKeys = [
  'width',
  'height',
  'marginRight',
  'marginLeft',
  'margin',
  'size',
  'background',
  'backgroundColor',
] as const;

/** 从列配置对象中提取 inline style */
export function getSkeletonItemStyle(item: SkeletonRowColObj): Record<string, string> {
  return styleKeys
    .filter((key) => key in item && item[key] != null)
    .reduce<Record<string, string>>((style, key) => {
      const val = item[key] as string;
      return key === 'size' ? { ...style, width: val, height: val } : { ...style, [key]: val };
    }, {});
}

const defaultCol = { type: 'text' } as const;

/** 将列配置标准化为对象数组，确保每项都有 type */
export function parseSkeletonCols<T = unknown>(
  cols: TdSkeletonRowColItem<T> | TdSkeletonRowColItem<T>[]
): Array<SkeletonRowColObj<T> & { type: 'rect' | 'circle' | 'text' }> {
  if (Array.isArray(cols)) {
    return cols.map((item) => (isNumber(item) ? { ...defaultCol } : { ...defaultCol, ...item }));
  }
  if (isNumber(cols)) {
    return Array.from({ length: cols }, () => ({ ...defaultCol }));
  }
  return [{ ...defaultCol, ...cols }];
}

/** skeleton 共享常量集合 */
export const skeletonConstMap = {
  /** 快捷主题对应的行列布局预设 */
  themeMap: {
    text: [1],
    avatar: [{ type: 'circle', size: '56px' }],
    paragraph: [1, 1, { width: '70%' }],
    'avatar-text': [[{ type: 'circle' }, { type: 'text', height: '32px' }]],
    tab: [{ height: '30px' }, { height: '200px' }],
    article: [
      { type: 'rect', height: '30px', width: '100%' },
      { type: 'rect', height: '200px', width: '100%' },
      [
        { type: 'text', height: '30px' },
        { type: 'text', height: '30px' },
        { type: 'text', height: '30px' },
      ],
      [
        { type: 'text', height: '30px' },
        { type: 'text', height: '30px' },
      ],
      [
        { type: 'text', height: '30px' },
        { type: 'text', height: '30px' },
      ],
      [
        { type: 'text', height: '30px' },
        { type: 'text', height: '30px' },
      ],
    ],
  } as Record<'text' | 'avatar' | 'paragraph' | 'avatar-text' | 'tab' | 'article', TdSkeletonRowCol<never>>,
} as const;
