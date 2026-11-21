import type { StudyCard } from '../types';

/**
 * Кінець локального дня (23:59:59.999).
 * Порівнюємо dueAt саме з ним, а не з `now`, щоб картка, призначена на сьогодні,
 * не випадала через години й перехід на літній/зимовий час.
 * Якщо в тебе вже є date.ts у shared/utils, перенеси цю функцію туди.
 */
export const endOfDay = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);

/**
 * Вибирає картки, які треба повторити сьогодні: dueAt <= кінець дня.
 * Найбільш прострочені йдуть першими. `limit` обмежує кількість (денна ціль).
 * Чиста функція: вхідний масив не змінюється.
 */
export const getDueCards = (cards: StudyCard[], now: Date, limit?: number): StudyCard[] => {
  const endOfToday = endOfDay(now).getTime();

  const due = cards
    .filter((card) => card.sm2.dueAt.getTime() <= endOfToday)
    .sort((a, b) => a.sm2.dueAt.getTime() - b.sm2.dueAt.getTime());

  return limit === undefined ? due : due.slice(0, Math.max(0, limit));
};
