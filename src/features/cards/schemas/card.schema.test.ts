import { cardSchema } from './card.schema';

const valid = { front: 'apple', back: 'яблуко', example: 'I eat an apple.' };

describe('cardSchema', () => {
  it('приймає коректні дані', () => {
    expect(cardSchema.safeParse(valid).success).toBe(true);
  });

  it('дозволяє порожній приклад', () => {
    expect(cardSchema.safeParse({ ...valid, example: '' }).success).toBe(true);
  });

  it('вимагає лицьову сторону', () => {
    expect(cardSchema.safeParse({ ...valid, front: '   ' }).success).toBe(false);
  });

  it('вимагає зворотну сторону', () => {
    expect(cardSchema.safeParse({ ...valid, back: '' }).success).toBe(false);
  });

  it('відхиляє занадто довгий текст', () => {
    expect(cardSchema.safeParse({ ...valid, front: 'a'.repeat(501) }).success).toBe(false);
  });

  it('обрізає пробіли по краях', () => {
    const result = cardSchema.safeParse({ ...valid, front: '  apple  ' });
    expect(result.success && result.data.front).toBe('apple');
  });
});
