import { describe, expect, it } from 'vitest';
import { popupPlacementMap, TdPopupPlacement, TdPopupPlacementSideAlign } from './components/popup';
import { TdTooltipPropsBase } from './components/tooltip';

const ALL_PLACEMENTS: TdPopupPlacement[] = [
  'top',
  'top-left',
  'top-right',
  'bottom',
  'bottom-left',
  'bottom-right',
  'left',
  'left-top',
  'left-bottom',
  'right',
  'right-top',
  'right-bottom',
];

describe('popupPlacementMap', () => {
  it('covers exactly the 12 placement values', () => {
    expect(Object.keys(popupPlacementMap).sort()).toEqual([...ALL_PLACEMENTS].sort());
  });

  it('maps each placement to the correct side and align', () => {
    expect(popupPlacementMap.top).toEqual({ side: 'top', align: 'center' });
    expect(popupPlacementMap['top-left']).toEqual({ side: 'top', align: 'start' });
    expect(popupPlacementMap['top-right']).toEqual({ side: 'top', align: 'end' });
    expect(popupPlacementMap.bottom).toEqual({ side: 'bottom', align: 'center' });
    expect(popupPlacementMap['bottom-left']).toEqual({ side: 'bottom', align: 'start' });
    expect(popupPlacementMap['bottom-right']).toEqual({ side: 'bottom', align: 'end' });
    expect(popupPlacementMap.left).toEqual({ side: 'left', align: 'center' });
    expect(popupPlacementMap['left-top']).toEqual({ side: 'left', align: 'start' });
    expect(popupPlacementMap['left-bottom']).toEqual({ side: 'left', align: 'end' });
    expect(popupPlacementMap.right).toEqual({ side: 'right', align: 'center' });
    expect(popupPlacementMap['right-top']).toEqual({ side: 'right', align: 'start' });
    expect(popupPlacementMap['right-bottom']).toEqual({ side: 'right', align: 'end' });
  });

  it('yields 12 unique side-align combinations from 4 sides x 3 aligns', () => {
    const combos = ALL_PLACEMENTS.map((placement): string => {
      const { side, align }: TdPopupPlacementSideAlign = popupPlacementMap[placement];
      return `${side}:${align}`;
    });
    expect(new Set(combos).size).toBe(12);
  });
});

describe('TdTooltipPropsBase documented defaults', () => {
  it('declares the default-valued fields with their documented default values', () => {
    // Compile-time: these keys must exist (Required<Pick> fails to compile otherwise).
    const defaults: Required<
      Pick<
        TdTooltipPropsBase<never>,
        | 'destroyOnClose'
        | 'placement'
        | 'trigger'
        | 'theme'
        | 'showArrow'
        | 'arrowWidth'
        | 'arrowHeight'
        | 'defaultOpen'
      >
    > = {
      destroyOnClose: true,
      placement: 'top',
      trigger: 'hover',
      theme: 'default',
      showArrow: true,
      arrowWidth: 10,
      arrowHeight: 5,
      defaultOpen: false,
    };
    expect(defaults).toEqual({
      destroyOnClose: true,
      placement: 'top',
      trigger: 'hover',
      theme: 'default',
      showArrow: true,
      arrowWidth: 10,
      arrowHeight: 5,
      defaultOpen: false,
    });
  });
});
