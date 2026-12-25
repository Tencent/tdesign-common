/* eslint-disable camelcase */
import type { GlobalConfigProvider } from '../components/config-provider.js';
import { defaultConfig, mergeGlobalConfig } from '../components/config-provider.js';
import { en_US } from './en_US.js';
import { zh_CN } from './zh_CN.js';

export { en_US, zh_CN };

/**
 * 全局配置默认值：行为默认值 + 中文文案。
 */
export const defaultGlobalConfig: GlobalConfigProvider = mergeGlobalConfig(defaultConfig, zh_CN);
