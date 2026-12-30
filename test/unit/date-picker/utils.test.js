import { describe, it, expect } from 'vitest';
import { extractTimeFormat, formatTime } from '../../../js/date-picker/format';
import { getWeeks } from '../../../js/date-picker/utils';

describe('getWeeks', () => {
  it('starts with the first of the month when both dates are Sunday', () => {
    const weeks = getWeeks({ year: 2025, month: 5 }, { firstDayOfWeek: 7 });
    expect(weeks).toHaveLength(6);
    expect(weeks[0][0].value).toEqual(new Date(2025, 5, 1));
    expect(weeks[5][6].value).toEqual(new Date(2025, 6, 12));
  });

  it('keeps the preceding Sunday when the first of the month is a Monday', () => {
    const weeks = getWeeks({ year: 2025, month: 8 }, { firstDayOfWeek: 7 });
    expect(weeks[0][0].value).toEqual(new Date(2025, 7, 31));
    expect(weeks[0][1].value).toEqual(new Date(2025, 8, 1));
  });
});

describe('utils', () => {
  describe(' extractTimeFormat', () => {
    it('YYYY-MM-DD HH:mm:ss', () => {
      const res = extractTimeFormat('YYYY-MM-DD HH:mm:ss');
      expect(res).toBe('HH:mm:ss');
    });

    it('YYYY-MM-DD HH时mm分ss秒', () => {
      const res = extractTimeFormat('YYYY-MM-DD HH时mm分ss秒');
      expect(res).toBe('HH时mm分ss秒');
    });

    it('YYYY-MM-DD HH时mm分ss秒SSS毫秒', () => {
      const res = extractTimeFormat('YYYY-MM-DD HH时mm分ss秒SSS毫秒');
      expect(res).toBe('HH时mm分ss秒SSS毫秒');
    });
  });
  describe('formatTime', () => {
    it('valid date time value, return time value of datetime', () => {
      const res = formatTime('2025-08-26 10:24:24', 'YYYY-MM-DD HH:mm:ss', 'HH:mm:ss');
      expect(res).toBe('10:24:24');
    });

    it('valid date time value, format and defaultTime, return time value of datetime', () => {
      const res = formatTime('2025-08-26 10:24:24', 'YYYY-MM-DD HH:mm:ss', 'HH:mm:ss', '00:00:00');
      expect(res).toBe('10:24:24');
    });

    it('valid array type date time value and format, return time value of datetime', () => {
      const res = formatTime(['2025-08-26 10:24:24', '2025-08-26 10:24:24'], 'YYYY-MM-DD HH:mm:ss', 'HH:mm:ss', [
        '00:00:00',
        '23:59:59',
      ]);
      expect(res).toEqual(['10:24:24', '10:24:24']);
    });

    it('invalid date time value and defaultTime, return defaultTime', () => {
      const res = formatTime('2025-08-26', 'YYYY-MM-DD HH:mm:ss', 'HH:mm:ss', '00:00:00');
      expect(res).toBe('00:00:00');
    });

    it('invalid array type date time value, return time value of datetime', () => {
      const res = formatTime(['2025-08-26', '2025-08-26'], 'YYYY-MM-DD HH:mm:ss', 'HH:mm:ss', ['00:00:00', '23:59:59']);
      expect(res).toEqual(['00:00:00', '23:59:59']);
    });
  });
});
