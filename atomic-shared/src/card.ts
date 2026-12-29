import type { TdLoadingPropsBase } from './loading.js';

/**
 * Card 区域的内联样式类型。
 * 各框架包使用时可直接传入框架自身的 style 对象。
 */
export type TdCardStyle = Record<string, string | number | undefined>;

/**
 * 透传给 Card 内部 Loading 的属性（`loading` 由卡片 `loading` 控制）。
 */
export type TdCardLoadingProps<T = unknown> = Omit<TdLoadingPropsBase<T>, 'loading'>;

export interface TdCardHeaderPropsBase<T = unknown> {
  /**
   * 卡片操作区
   */
  actions?: string | T;
  /**
   * 卡片中的用户头像，仅在海报风格的卡片中有效
   */
  avatar?: string | T;
  /**
   * 卡片描述文案
   */
  description?: string | T;
  /**
   * 卡片顶部内容，优先级高于其他所有元素
   */
  header?: string | T;
  /**
   * 头部是否带分割线，仅在有header时有效
   * @default false
   */
  headerBordered?: boolean;
  /**
   * 卡片状态内容，仅在操作区域不在顶部时有效（即 `theme=poster2` ）
   * @default ''
   */
  status?: string;
  /**
   * 卡片副标题
   */
  subtitle?: string | T;
  /**
   * 卡片标题
   */
  title?: string | T;
  /**
   * 尺寸
   * @default medium
   */
  size?: 'medium' | 'small';
  /**
   * 卡片风格：普通风格、海报风格1（操作区域在顶部）、海报风格2（操作区域在底部）
   * @default normal
   */
  theme?: 'normal' | 'poster1' | 'poster2';
}

export interface TdCardPropsBase<T = unknown> extends TdCardHeaderPropsBase<T> {
  /**
   * 是否有边框
   * @default true
   */
  bordered?: boolean;
  /**
   * 卡片内容区域自定义类名
   */
  bodyClass?: string;
  /**
   * 卡片内容区域自定义类名（legacy 别名，与 `bodyClass` 合并）
   */
  bodyClassName?: string;
  /**
   * 卡片内容区域自定义内联样式
   */
  bodyStyle?: TdCardStyle;
  /**
   * 卡片内容
   */
  content?: string | T;
  /**
   * 卡片封面图。值类型为字符串，会自动使用 `img` 标签输出封面图；也可以完全最定义封面图
   */
  cover?: string | T;
  /**
   * 卡片底部内容，可完全自定义
   */
  footer?: string | T;
  /**
   * 卡片底部区域自定义类名
   */
  footerClass?: string;
  /**
   * 卡片底部区域自定义类名（legacy 别名，与 `footerClass` 合并）
   */
  footerClassName?: string;
  /**
   * 卡片底部区域自定义内联样式
   */
  footerStyle?: TdCardStyle;
  /**
   * hover时是否有阴影
   * @default false
   */
  hoverShadow?: boolean;
  /**
   * 卡片顶部区域自定义类名
   */
  headerClass?: string;
  /**
   * 卡片顶部区域自定义类名（legacy 别名，与 `headerClass` 合并）
   */
  headerClassName?: string;
  /**
   * 卡片顶部区域自定义内联样式
   */
  headerStyle?: TdCardStyle;
  /**
   * 加载状态。true 时在内容区显示加载遮罩；传入自定义节点时替换默认加载指示器，卡片结构保持不变。
   * @default false
   */
  loading?: boolean | T;
  /**
   * 透传加载组件(Loading)的全部属性；`loading` 始终由卡片 `loading` 控制，
   * `indicator` 优先级为卡片 `loading` 自定义节点 > `loadingProps.indicator` > 默认 Spinner。
   */
  loadingProps?: TdCardLoadingProps<T>;
  /**
   * 是否显示卡片阴影，默认不显示
   * @default false
   */
  shadow?: boolean;
}
