import { describe, expect, it } from 'vitest';
import { Color } from '../../../js/color-picker';

const gradient = 'linear-gradient(90deg,#00ff00 0%,#0000ff 100%)';
const cmykCases = [
  {
    name: 'red',
    channels: { c: 0, m: 100, y: 100, k: 0 },
    input: 'cmyk(0, 100, 100, 0)',
    rgba: { r: 255, g: 0, b: 0, a: 1 },
    color: 'rgba(255, 0, 0, 1)',
    selectedIndex: 0,
    unselectedColor: 'rgb(0, 0, 255)',
  },
  {
    name: 'cyan',
    channels: { c: 100, m: 0, y: 0, k: 0 },
    input: 'cmyk(100, 0, 0, 0)',
    rgba: { r: 0, g: 255, b: 255, a: 1 },
    color: 'rgba(0, 255, 255, 1)',
    selectedIndex: 1,
    unselectedColor: 'rgb(0, 255, 0)',
  },
];

describe('color-picker/Color', () => {
  it.each(cmykCases)('updates the selected gradient stop with CMYK $name', (testCase) => {
    const color = new Color(gradient);
    const ids = color.gradientColors.map((point) => point.id);
    color.gradientSelectedId = ids[testCase.selectedIndex];
    const input = Color.object2color(testCase.channels, 'CMYK');
    expect(input).toBe(testCase.input);

    color.update(input);

    expect(color.getRgba()).toEqual(testCase.rgba);
    expect(color.gradientSelectedPoint.color).toBe(testCase.color);
    expect(color.gradientColors[1 - testCase.selectedIndex].color).toBe(testCase.unselectedColor);
    expect(color.gradientColors.map((point) => point.id)).toEqual(ids);
    expect(color.gradientColors.map((point) => point.left)).toEqual([0, 100]);
    expect(color.gradientSelectedId).toBe(ids[testCase.selectedIndex]);
    expect(color.gradientDegree).toBe(90);
    expect(color.isGradient).toBe(true);
  });

  it.each(cmykCases)('preserves non-gradient CMYK $name parsing', (testCase) => {
    const input = Color.object2color(testCase.channels, 'CMYK');
    const color = new Color('#000000');

    color.update(input);

    expect(color.getRgba()).toEqual(testCase.rgba);
    expect(color.originColor).toBe(testCase.input);
    expect(color.isGradient).toBe(false);
    expect(new Color(input).getRgba()).toEqual(testCase.rgba);
  });

  it.each([
    ['RGB', 'rgb(255, 0, 0)', { r: 255, g: 0, b: 0, a: 1 }],
    ['HEX', '#ff0000', { r: 255, g: 0, b: 0, a: 1 }],
    ['RGBA', 'rgba(255, 0, 0, 0.25)', { r: 255, g: 0, b: 0, a: 0.25 }],
  ])('preserves %s gradient stop editing', (_, input, rgba) => {
    const color = new Color(gradient);
    const selectedId = color.gradientSelectedId;

    color.update(input as string);

    expect(color.getRgba()).toEqual(rgba);
    expect(color.gradientSelectedId).toBe(selectedId);
    expect(color.gradientColors[1].color).toBe('rgb(0, 0, 255)');
    expect(color.gradientColors.map((point) => point.left)).toEqual([0, 100]);
    expect(color.gradientDegree).toBe(90);
  });

  it('applies the same CMYK value to a newly selected gradient stop', () => {
    const color = new Color(gradient);
    const ids = color.gradientColors.map((point) => point.id);
    const [, secondId] = ids;
    const input = Color.object2color({ c: 0, m: 100, y: 100, k: 0 }, 'CMYK');

    color.update(input);
    expect(color.gradientColors[0].color).toBe('rgba(255, 0, 0, 1)');
    color.gradientSelectedId = secondId;
    color.update(input);

    expect(color.gradientColors.map((point) => point.color)).toEqual(['rgba(255, 0, 0, 1)', 'rgba(255, 0, 0, 1)']);
    expect(color.gradientColors.map((point) => point.id)).toEqual(ids);
    expect(color.gradientSelectedId).toBe(secondId);
  });

  it('preserves whole-gradient replacement after an individual stop edit', () => {
    const color = new Color(gradient);
    const ids = color.gradientColors.map((point) => point.id);
    const [, secondId] = ids;
    color.gradientSelectedId = secondId;
    color.update('rgb(255, 0, 0)');
    const replacement = 'linear-gradient(45deg,#ffff00 25%,#00ffff 75%)';

    color.update(replacement);

    expect(color.originColor).toBe(replacement);
    expect(color.gradientDegree).toBe(45);
    expect(color.gradientColors.map((point) => point.left)).toEqual([25, 75]);
    expect(color.gradientColors.map((point) => point.color)).toEqual(['rgb(255, 255, 0)', 'rgb(0, 255, 255)']);
    expect(color.gradientColors.map((point) => point.id)).toEqual(ids);
    expect(color.gradientSelectedId).toBe(secondId);
    expect(color.getRgba()).toEqual({ r: 0, g: 255, b: 255, a: 1 });
    expect(color.isGradient).toBe(true);
  });
});
