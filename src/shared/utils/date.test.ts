import { formatDateToDisplay, parseDisplayDateToIso } from './date';

describe('date utils', () => {
  it('formats ISO date to DD.MM.YYYY', () => {
    expect(formatDateToDisplay('2026-05-29T10:00:00Z')).toBe('29.05.2026');
    expect(formatDateToDisplay('2026-08-16 18:26:01.326418+00')).toBe('16.08.2026');
  });

  it('handles null or empty date gracefully', () => {
    expect(formatDateToDisplay(null)).toBe('–');
    expect(formatDateToDisplay(undefined)).toBe('–');
    expect(formatDateToDisplay('')).toBe('–');
  });

  it('parses DD.MM.YYYY to YYYY-MM-DD', () => {
    expect(parseDisplayDateToIso('07.05.2009')).toBe('2009-05-07');
    expect(parseDisplayDateToIso(null)).toBeNull();
  });
});
