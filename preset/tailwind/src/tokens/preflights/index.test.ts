import postcss from 'postcss';
import { describe, expect, it } from 'vitest';
import { getPreflights } from '../index';

const joinPreflightCss = (): string =>
  getPreflights()
    .map((i) => (i as any).getCSS())
    .join('');

describe('preflights', () => {
  it('should generate preflights', () => {
    const preflights = getPreflights();
    expect(preflights).toHaveLength(1);
    expect(preflights[0].layer).toBe('preflights');
    expect(joinPreflightCss()).toContain(':root{');
  });

  // 防回归：preflight 模板字符串里误写 `//` 注释等非法 CSS 只会在下游
  // postcss 消费（tailwind preset 的 dist-css → app site.css）时炸掉，
  // 快照测试不解析 CSS 抓不住；此处直接用 postcss 解析全部产物
  it('should generate postcss-parseable CSS', () => {
    expect(() => postcss.parse(joinPreflightCss())).not.toThrow();
  });
});
