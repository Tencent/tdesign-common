import type { AttachNode } from '../types.js';

export interface ImageInfo {
  mainImage: string | File;
  thumbnail?: string | File;
  download?: boolean;
  isSvg?: boolean;
}

export interface ImageScale {
  max: number;
  min: number;
  step: number;
  defaultScale: number;
}

export interface ImageViewerScale {
  minWidth: number;
  minHeight: number;
}

/** image-viewer 内部常量集合 */
export const imageViewerConstMap = {
  /** 旋转步进角度，每次旋转 -90 度（顺时针视角下为逆时针 90 度） */
  rotateDeg: -90,
  /** 镜像默认值，1 表示正常，-1 表示水平翻转 */
  mirrorDefault: 1,
  /** 默认缩放配置 */
  defaultImageScale: {
    max: 2,
    min: 0.5,
    step: 0.2,
    defaultScale: 1,
  } as ImageScale,
  /** modeless 模式下预览器的最小宽高限制 */
  defaultViewerScale: {
    minWidth: 1000,
    minHeight: 590,
  } as ImageViewerScale,
};

/**
 * 图片数据与索引控制（Root 的 composables 消费，经 context 下发）。
 */
export interface TdImageViewerDataProps<T = unknown> {
  /**
   * 图片数组。`mainImage` 表示主图，必传；`thumbnail` 表示缩略图，如果不存在，则使用主图显示；`download` 是否允许下载图片，默认允许下载。示例: `['img_url_1', 'img_url_2']`，`[{ thumbnail: 'small_image_url', mainImage: 'big_image_url', download: false }]`
   * @default []
   */
  images?: Array<string | File | ImageInfo>;
  /**
   * 当前预览图片所在的下标
   * @default 0
   */
  index?: number;
  /**
   * 当前预览图片所在的下标，非受控属性
   * @default 0
   */
  defaultIndex?: number;
  /**
   *  图片缩放相关配置。`imageScale.max` 缩放的最大比例；`imageScale.min` 缩放的最小比例；`imageScale.step` 缩放的步长速度; `imageScale.defaultScale` 默认的缩放比例
   */
  imageScale?: Partial<ImageScale>;
  /**
   * 预览标题
   */
  title?: string | T;
  onIndexChange?: (index: number, context: { trigger: 'prev' | 'next' | 'current' }) => void;
}

/**
 * Controller 状态输入（各框架 `useImageViewerController` adapter 消费）：
 * 受控/非受控索引、缩放配置与切换回调，脱离 `images`/`title` 等展示数据。
 */
export interface TdImageViewerControllerProps extends Pick<
  TdImageViewerDataProps,
  'defaultIndex' | 'imageScale' | 'index' | 'onIndexChange'
> {}

/**
 * 预览器展示形态（Content 消费：决定遮罩渲染与层级）。
 */
export interface TdImageViewerDisplayProps {
  /**
   * 模态预览（modal）和非模态预览（modeless)
   * @default modal
   */
  mode?: 'modal' | 'modeless';
  /**
   * 层级，默认为 3000
   */
  zIndex?: number;
  /**
   * 是否显示遮罩层。`mode=modal` 时，默认显示；`mode=modeless` 时，默认不显示。
   * 未设置时由 mode 决定
   */
  showOverlay?: boolean;
  /**
   * 是否在点击遮罩层时，触发预览关闭。未设置时默认关闭
   */
  closeOnOverlay?: boolean;
  /**
   * 按下 ESC 时是否触发图片预览器关闭事件。未设置时默认关闭
   */
  closeOnEscKeydown?: boolean;
}

/**
 * 触发与挂载（Facade 消费）。
 */
export interface TdImageViewerTriggerProps<T = unknown> {
  /**
   * 指定挂载节点。数据类型为 String 时，会被当作选择器处理，进行节点查询。示例：'body' 或 () => document.body
   * @default 'body'
   */
  attach?: AttachNode;
  /**
   * 触发图片预览的元素，可能是一个预览按钮，可能是一张缩略图，完全自定义，默认为预览图片的缩略图。
   * Facade 映射到 trigger/default slot
   */
  trigger?: T | ((params: { open: (index?: number) => void }) => T);
  /**
   * 隐藏/显示预览（`open` 的 legacy 加性别名；同时传入时显式 `open` 优先）
   */
  visible?: boolean;
  /**
   * 隐藏/显示预览，非受控属性（`defaultOpen` 的 legacy 加性别名；同时传入时显式 `defaultOpen` 优先）
   * @default false
   */
  defaultVisible?: boolean;
}

/**
 * 预览器主体（Body 消费）。
 */
export interface TdImageViewerBodyPropsBase<T = unknown> {
  /**
   * 是否展示关闭按钮，值为 `true` 显示默认关闭按钮；值为 `false` 则不显示关闭按钮；也可以完全自定义关闭按钮。
   * Facade 透传给 ImageViewer.Close part
   * @default true
   */
  closeBtn?: boolean | T;
  /**
   * 切换预览图片的左图标，可自定义。boolean 部分控制显隐；自定义图标通过 navArrow slot 传入
   * @default true
   */
  navigationArrow?: boolean | T;
  /**
   * 图片预览中的 `<img>` 标签的原生属性，[MDN 定义](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy)
   */
  imageReferrerpolicy?:
    | 'no-referrer'
    | 'no-referrer-when-downgrade'
    | 'origin'
    | 'origin-when-cross-origin'
    | 'same-origin'
    | 'strict-origin'
    | 'strict-origin-when-cross-origin'
    | 'unsafe-url';
  /**
   * 限制预览器缩放的最小宽度和最小高度，仅 `mode=modeless` 时有效
   */
  viewerScale?: ImageViewerScale;
}

export interface TdImageViewerPropsBase<T = unknown>
  extends
    TdImageViewerDataProps<T>,
    TdImageViewerDisplayProps,
    TdImageViewerTriggerProps<T>,
    TdImageViewerBodyPropsBase<T> {
  /**
   * 是否允许拖拽调整 modeless 窗口位置。`mode=modeless` 时默认允许；`mode=modal` 时不生效
   */
  draggable?: boolean;
  /**
   * 关闭时触发，事件参数包含触发关闭的来源：关闭按钮、遮罩层、ESC 键
   */
  onClose?: (context: { trigger: 'close-btn' | 'overlay' | 'esc'; e: MouseEvent | KeyboardEvent }) => void;
  /**
   * 自定义预览图片下载操作，url为图片链接
   */
  onDownload?: (url: string | File) => void;
}
