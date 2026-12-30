import { lerp } from 'es-toolkit';
import type { ImageScale } from '../components/image-viewer.js';
import { imageViewerConstMap } from '../components/image-viewer.js';
import { clamp } from '../es-toolkit.js';
import { positiveAdd, positiveSubtract } from './input-number/arithmetic.js';

/** 位移偏移量 */
export interface TranslateOffset {
  translateX: number;
  translateY: number;
}

/** 缩放选项 */
export interface ZoomOptions {
  /** 缩放中心点 X 坐标（相对于预览图片容器中心的偏移量） */
  mouseOffsetX?: number;
  /** 缩放中心点 Y 坐标（相对于预览图片容器中心的偏移量） */
  mouseOffsetY?: number;
  /** 当前位移 */
  currentTranslate?: TranslateOffset;
}

/** 缩放结果 */
export interface ZoomResult {
  /** 缩放后的新位移 */
  newTranslate?: TranslateOffset;
}

/**
 * 计算最短路径归零的旋转补偿值
 * 用于 resetRotate 场景：避免 CSS transition 时图片"倒转一大圈"
 *
 * @param currentDeg 当前累计旋转角度
 * @returns 需要减去的补偿值（rotate.value -= 返回值 即可归零）
 */
export function calcResetRotation(currentDeg: number): number {
  let degreeToRotate = currentDeg % 360;
  if (degreeToRotate > 180) degreeToRotate -= 360;
  else if (degreeToRotate <= -180) degreeToRotate += 360;
  return degreeToRotate === 0 ? 0 : degreeToRotate;
}

/**
 * 计算缩放后的位移补偿
 * 公式：newTranslate = scaleRatio * T + (1 - scaleRatio) * Z
 */
export function calculateTranslateOffset(
  oldScale: number,
  newScale: number,
  options?: ZoomOptions
): TranslateOffset | undefined {
  if (options?.mouseOffsetX == null || options?.mouseOffsetY == null) {
    return undefined;
  }

  if (oldScale === 0) return undefined;

  const scaleRatio = newScale / oldScale;
  const { translateX = 0, translateY = 0 } = options?.currentTranslate ?? {};
  const { mouseOffsetX, mouseOffsetY } = options;

  return {
    translateX: lerp(mouseOffsetX, translateX, scaleRatio),
    translateY: lerp(mouseOffsetY, translateY, scaleRatio),
  };
}

/**
 * 执行一次 zoom in 并计算位移补偿
 */
export function zoomIn(
  oldScale: number,
  step: number,
  min: number,
  max: number,
  options?: ZoomOptions
): { newScale: number; zoomResult: ZoomResult } {
  const newScale = clamp(positiveAdd(oldScale, step), min, max);
  return {
    newScale,
    zoomResult: { newTranslate: calculateTranslateOffset(oldScale, newScale, options) },
  };
}

/**
 * 执行一次 zoom out 并计算位移补偿
 */
export function zoomOut(
  oldScale: number,
  step: number,
  min: number,
  max: number,
  options?: ZoomOptions
): { newScale: number; zoomResult: ZoomResult } {
  const newScale = clamp(positiveSubtract(oldScale, step), min, max);
  return {
    newScale,
    zoomResult: { newTranslate: calculateTranslateOffset(oldScale, newScale, options) },
  };
}

/** 合并用户传入的 imageScale 与默认值 */
export function mergeImageScale(imageScale?: Partial<ImageScale>): Required<ImageScale> {
  return {
    ...imageViewerConstMap.defaultImageScale,
    ...imageScale,
  };
}
