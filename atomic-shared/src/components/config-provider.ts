import type { TdSizeEnum } from '../types.js';
import type { TdMessagePlacement } from './message.js';
import type { TdNotificationPlacement } from './notification.js';
import type { UploadConfig } from './upload.js';
import { cloneDeep, mergeWith } from '../es-toolkit.js';

/**
 * ConfigProvider 全局配置的类型与纯函数。
 *
 * 跨框架共享：`GlobalConfigProvider` 及各组件子配置接口在此自描述，
 * 不引用任何 UI 包 props（避免循环依赖）。UI 包消费时用类型断言对齐自身 props。
 */

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export interface PaginationConfig {
  /**
   * 语言配置，每页条数文本，示例：`'{size} 条/页'`
   */
  itemsPerPage?: string;
  /**
   * 语言配置，页码跳转文本，示例：'跳至'
   */
  jumpTo?: string;
  /**
   * 语言配置，数据总条数文本，示例：`'共 {count} 条数据'`
   */
  total?: string;
  /**
   * 语言配置，跳转后缀（总页数）文本，示例：`'/ {pages} 页'`
   */
  totalPages?: string;
  /**
   * 默认每页条数
   * @default 10
   */
  pageSize?: number;
  /**
   * 默认是否显示跳转输入框
   * @default false
   */
  showJumper?: boolean;
}

export interface TableConfig {
  /**
   * 语言配置，“暂无数据”描述文本
   */
  empty?: string;
  /**
   * 语言配置，“正在加载中，请稍后”描述文本
   */
  loadingText?: string;
  /**
   * 语言配置，“点击加载更多”描述文本
   */
  loadingMoreText?: string;
  /**
   * 默认表格尺寸
   * @default 'medium'
   */
  size?: TdSizeEnum;
}

export interface SelectConfig {
  /**
   * 语言配置，“暂无数据”描述文本
   */
  empty?: string;
  /**
   * 语言配置，“正在加载中，请稍后”描述文本
   */
  loadingText?: string;
}

export interface ComboboxConfig {
  /**
   * 语言配置，“暂无数据”描述文本
   */
  empty?: string;
  /**
   * 语言配置，“正在加载中，请稍后”描述文本
   */
  loadingText?: string;
}

export interface AutoCompleteConfig {
  /**
   * 语言配置，“暂无数据”描述文本
   */
  empty?: string;
}

export interface DatePickerConfig {
  /** Placeholder shown when no date is selected. */
  placeholder?: string;
  /** Accessible label for the clear control. */
  clear?: string;
  /** Text for the date-time draft's confirm action (ADR 0049). */
  confirm?: string;
  /** Tooltip shown on the previous-month control. */
  preMonth?: string;
  /** Tooltip shown on the current-month control. */
  now?: string;
  /** Tooltip shown on the next-month control. */
  nextMonth?: string;
  /** Month labels (January…December) used by the header month selector. */
  months?: string[];
  /** Quarter labels (Q1…Q4 in English, 一季度…四季度 in Chinese). */
  quarters?: string[];
  /** Header of the week-number column in `mode="week"` (legacy `周` / `W`). */
  weekAbbreviation?: string;
  /** Locale tag forwarded to the underlying primitive. */
  locale?: string;
}

export interface TimePickerConfig {
  /** Placeholder shown when no time is selected. */
  placeholder?: string;
  /** Text for the confirm action. */
  confirm?: string;
  /** Text for the current-time action. */
  now?: string;
  /** Label for the ante-meridiem column. */
  anteMeridiem?: string;
  /** Label for the post-meridiem column. */
  postMeridiem?: string;
}

export interface DateRangePickerConfig {
  /** Placeholders for the start and end values. */
  placeholder?: [string, string];
  /** Text displayed between the start and end values. */
  separator?: string;
  /** Accessible label for the clear control. */
  clear?: string;
}

export interface TreeConfig {
  /**
   * 语言配置，“暂无数据”描述文本
   */
  empty?: string;
}

export interface EmptyTitleTextConfig {
  /** 建设中 */
  maintenance?: string;
  /** 成功 */
  success?: string;
  /** 失败 */
  fail?: string;
  /** 暂无数据 */
  empty?: string;
  /** 网络错误 */
  'network-error'?: string;
}

export interface EmptyImageConfig {
  maintenance?: unknown;
  success?: unknown;
  fail?: unknown;
  empty?: unknown;
  'network-error'?: unknown;
}

export interface EmptyConfig {
  /**
   * 空状态组件各类型的标题文本配置
   */
  titleText?: EmptyTitleTextConfig;
  /**
   * 空状态组件各类型的图片配置（值类型为字符串时表示图片地址，亦可为 TNode）
   */
  image?: EmptyImageConfig;
}

export interface DialogConfig {
  /**
   * 语言配置，“取消”描述文本
   */
  cancel?: string;
  /**
   * 语言配置，“确认”描述文本
   */
  confirm?: string;
  /**
   * 点击蒙层时是否触发关闭事件
   * @default true
   */
  closeOnOverlayClick?: boolean;
  /**
   * 按下 ESC 时是否触发关闭事件
   * @default true
   */
  closeOnEscKeydown?: boolean;
}

export interface GuideConfig {
  /**
   * 语言配置，「跳过」按钮文本
   */
  skip?: string;
  /**
   * 语言配置，「上一步」按钮文本
   */
  prev?: string;
  /**
   * 语言配置，「下一步」按钮文本
   */
  next?: string;
  /**
   * 语言配置，「完成」按钮文本
   */
  finish?: string;
}

export interface MessageConfig {
  /**
   * 默认持续时间（毫秒），0 表示不自动关闭
   */
  duration?: number;
  /**
   * 默认消息显示位置
   */
  placement?: TdMessagePlacement;
}

export interface NotificationConfig {
  /**
   * 默认持续时间（毫秒），0 表示不自动关闭
   */
  duration?: number;
  /**
   * 默认通知显示位置
   */
  placement?: TdNotificationPlacement;
}

/**
 * 取色面板（color-picker）的文案配置。
 *
 * 面板内部两个 leaf（SV 取色区 / 色相·透明度滑条）的 a11y 文案走这里，与其它组件一致：
 * 默认值来自语言包（`zh_CN` / `en_US`），调用方可经 `ConfigProvider.globalConfig` 覆盖。
 */
export interface ColorPickerConfig {
  /** 取色区的 aria-label */
  ariaLabel?: string;
  /** 取色区的 aria-roledescription */
  roledescription?: string;
  /** 色相滑条的 aria-label */
  hue?: string;
  /** 透明度滑条的 aria-label */
  alpha?: string;
  /** 2D 取色区只报单通道时的文案，`{value}` 是被改通道的值（如 `50%`） */
  saturationValue?: string;
  /** 2D 取色区只报单通道时的文案（亮度轴） */
  brightnessValue?: string;
  /** 2D 取色区的三通道文案（饱和度轴），`{saturation}` / `{brightness}` / `{hue}` 为带单位的值 */
  valueText?: string;
  /** 2D 取色区的三通道文案（亮度轴，当前通道排最前） */
  valueTextBrightness?: string;
  /** 色相滑条的 aria-valuetext，`{value}` 是角度数值 */
  hueValue?: string;
  /** 透明度滑条的 aria-valuetext，`{value}` 是百分比数值 */
  alphaValue?: string;
}

/**
 * 全局配置根类型：按组件名分组的子配置，无横切字段。
 */
export interface GlobalConfigProvider {
  /** 分页组件全局配置 */
  pagination?: PaginationConfig;
  /** 表格组件全局配置 */
  table?: TableConfig;
  /** 选择器组件全局配置 */
  select?: SelectConfig;
  /** 搜索选择器组件全局配置 */
  combobox?: ComboboxConfig;
  /** 自动补全输入组件全局配置 */
  autoComplete?: AutoCompleteConfig;
  /** 日期选择器组件全局配置 */
  datePicker?: DatePickerConfig;
  /** 时间选择器组件全局配置 */
  timePicker?: TimePickerConfig;
  /** 日期区间选择器组件全局配置 */
  dateRangePicker?: DateRangePickerConfig;
  /** 树组件全局配置 */
  tree?: TreeConfig;
  /** 空状态组件全局配置 */
  empty?: EmptyConfig;
  /** 对话框组件全局配置 */
  dialog?: DialogConfig;
  /** 引导组件全局配置 */
  guide?: GuideConfig;
  /** 消息组件全局配置 */
  message?: MessageConfig;
  /** 通知组件全局配置 */
  notification?: NotificationConfig;
  /** 上传组件全局配置 */
  upload?: UploadConfig;
  /** 取色面板全局配置 */
  colorPicker?: ColorPickerConfig;
}

/**
 * 解析后的全局配置：每个子配置在合并 `defaultGlobalConfig` 后必定存在。
 *
 * 只保证"这个键存在"，不把字段标成 `Required<>`——`defaultConfig` + 语言包铺满了
 * 行为值与文案，但 `empty.image` 这类项只有调用方配置后才有值；标 `Required` 会把
 * "漏配"重新说成"必有"，正是本任务要消除的那种谎报。
 */
export type ResolvedConfigProvider = {
  [K in keyof GlobalConfigProvider]-?: NonNullable<GlobalConfigProvider[K]>;
};

/** `GlobalConfigProvider` 的全部子配置键；`Record` 注解保证漏一个键就编译失败。 */
const globalConfigKeys: Record<keyof GlobalConfigProvider, true> = {
  pagination: true,
  table: true,
  select: true,
  combobox: true,
  autoComplete: true,
  datePicker: true,
  timePicker: true,
  dateRangePicker: true,
  tree: true,
  empty: true,
  dialog: true,
  guide: true,
  message: true,
  notification: true,
  upload: true,
  colorPicker: true,
};

const knownConfigKeys: ReadonlySet<string> = new Set(Object.keys(globalConfigKeys));

const warnedUnknownConfigKeys = new Set<string>();

/** 未知子配置键只在 dev 下警告一次（同一个键不重复），生产静默。 */
function warnUnknownConfigKeys(keys: string[]): void {
  for (const key of keys) {
    if (warnedUnknownConfigKeys.has(key)) continue;
    warnedUnknownConfigKeys.add(key);

    // eslint-disable-next-line no-undef
    const processEnv = (globalThis as { process?: { env?: { NODE_ENV?: string } } }).process?.env;
    if (processEnv?.NODE_ENV === 'production') return;
    console.warn(
      `[ConfigProvider] ignoring globalConfig entry "${key}" (unknown key or non-object value); known entries: ${Object.keys(globalConfigKeys).join(', ')}`
    );
  }
}

function isConfigObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isKnownConfigKey(key: string): key is keyof GlobalConfigProvider {
  return knownConfigKeys.has(key);
}

/**
 * 解析外部全局配置（对象字面量 / JSON / 变量）。
 *
 * 只做顶层解析：键必须是已知组件名、值必须是配置对象；其余键进 `unknownKeys`
 * （dev 下警告一次）。字段级校验不做——未匹配的字段按声明保持可选。
 * 深合并仍由 `mergeGlobalConfig` 负责。
 */
export function parseGlobalConfig(input: unknown): {
  config: DeepPartial<GlobalConfigProvider>;
  unknownKeys: string[];
} {
  const config: DeepPartial<GlobalConfigProvider> = {};
  const unknownKeys: string[] = [];
  if (!isConfigObject(input)) return { config, unknownKeys };

  // 只收顶层已知键 + 对象值；字段级形状交给类型声明（解析器不替调用方校验业务字段）。
  const accept = <K extends keyof GlobalConfigProvider>(key: K, value: Record<string, unknown>): void => {
    config[key] = value as DeepPartial<GlobalConfigProvider>[K];
  };

  for (const key of Object.keys(input)) {
    const value = input[key];
    if (!isKnownConfigKey(key)) {
      unknownKeys.push(key);
      continue;
    }
    if (value === undefined) continue;
    if (isConfigObject(value)) {
      accept(key, value);
    } else {
      unknownKeys.push(key);
    }
  }

  warnUnknownConfigKeys(unknownKeys);
  return { config, unknownKeys };
}

/**
 * 取一个已解析的子配置。
 *
 * 传入的 `globalConfig` 来自 `mergeGlobalConfig(defaultGlobalConfig, …)`：Provider 的
 * 每一层都从根配置起合并，因此子配置必定存在（`ResolvedConfigProvider` 的不变式）。
 * 该不变式收在这一个函数里，调用方不再各自断言。
 */
export function resolveConfigEntry<K extends keyof ResolvedConfigProvider>(
  config: GlobalConfigProvider,
  name: K
): ResolvedConfigProvider[K] {
  return (config[name] ?? {}) as ResolvedConfigProvider[K];
}

/**
 * 行为默认值（不含 locale 文案）。
 *
 * locale 文案由语言包（`src/locale/*`）提供，`defaultGlobalConfig = mergeGlobalConfig(defaultConfig, zh_CN)`。
 */
export const defaultConfig: GlobalConfigProvider = {
  pagination: {
    pageSize: 10,
    showJumper: false,
  },
  table: {
    size: 'medium',
  },
  dialog: {
    closeOnOverlayClick: true,
    closeOnEscKeydown: true,
  },
  message: {
    duration: 3000,
    placement: 'top',
  },
  notification: {
    duration: 3000,
    placement: 'top-right',
  },
};

/**
 * 合并两层全局配置。
 *
 * 语义：string/number/boolean 替换、对象深合并、数组覆盖（对齐 legacy `mergeWith`）。
 * `child` 中缺省（undefined）字段继承 `parent`。
 */
export function mergeGlobalConfig(
  parent: GlobalConfigProvider,
  child?: DeepPartial<GlobalConfigProvider>
): GlobalConfigProvider {
  const target = cloneDeep(parent) as GlobalConfigProvider;
  if (!child) return target;
  return mergeWith(target, child as GlobalConfigProvider, (objValue, srcValue) => {
    // 数组覆盖，避免误拼接（对齐 legacy merge 定制行为）
    if (Array.isArray(objValue)) {
      return srcValue;
    }
    // 返回 undefined 走默认深合并
    return undefined;
  });
}

/**
 * 轻量文案插值：替换 `{xxx}` 占位符。
 *
 * @example t('共 {count} 条数据', { count: 10 }) // '共 10 条数据'
 */
export function t(pattern: string, params: Record<string, string | number> = {}): string {
  return pattern.replace(/\{(\w+)\}/g, (_, key: string) => String(params[key] ?? ''));
}
