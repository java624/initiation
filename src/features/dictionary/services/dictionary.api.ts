import { supabase } from '@/shared/lib/supabase';
import { parseDictionaryEntry, RawEntry } from '../lib/dictionaryParser';
import { AddToDeckPayload, DictionaryEntry } from '../types';

export const dictionaryApi = {
  async lookupWord(word: string): Promise<DictionaryEntry> {
    const trimmed = word.trim().toLowerCase();
    if (!trimmed) {
      throw new Error('Введіть слово для пошуку');
    }

    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(trimmed)}`,
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Слово не знайдено в англійському словнику');
      }
      throw new Error('Помилка при запиті до словника');
    }

    const data = (await response.json()) as RawEntry[];
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('Не знайдено визначень');
    }

    return parseDictionaryEntry(data[0], trimmed);
  },

  async addWordToDeck(payload: AddToDeckPayload): Promise<void> {
    const { error } = await supabase.from('cards').insert({
      deck_id: payload.deckId,
      front: payload.front.trim(),
      back: payload.back.trim(),
      example: payload.example?.trim() || null,
      repetitions: 0,
      interval_days: 0,
      ease_factor: 2.5,
      due_at: new Date().toISOString(),
    });

    if (error) {
      throw new Error(error.message);
    }
  },
};
