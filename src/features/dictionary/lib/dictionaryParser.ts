import { DictionaryEntry, WordMeaning } from '../types';

export interface RawPhonetic {
  text?: string;
  audio?: string;
}

export interface RawDefinition {
  definition?: string;
  example?: string;
  synonyms?: string[];
  antonyms?: string[];
}

export interface RawMeaning {
  partOfSpeech?: string;
  definitions?: RawDefinition[];
  synonyms?: string[];
}

export interface RawEntry {
  word?: string;
  phonetic?: string;
  phonetics?: RawPhonetic[];
  meanings?: RawMeaning[];
  sourceUrls?: string[];
}

export const parseDictionaryEntry = (raw: RawEntry, fallbackWord: string): DictionaryEntry => {
  let phonetic = raw.phonetic;
  let audioUrl: string | undefined;

  if (Array.isArray(raw.phonetics)) {
    for (const p of raw.phonetics) {
      if (!phonetic && p.text) phonetic = p.text;
      if (!audioUrl && p.audio && p.audio.trim().length > 0) {
        audioUrl = p.audio.startsWith('http') ? p.audio : `https:${p.audio}`;
      }
    }
  }

  const meanings: WordMeaning[] = [];
  if (Array.isArray(raw.meanings)) {
    for (const m of raw.meanings) {
      meanings.push({
        partOfSpeech: m.partOfSpeech || 'general',
        definitions: (m.definitions || []).map((d) => ({
          definition: d.definition || '',
          example: d.example || undefined,
          synonyms: d.synonyms || [],
          antonyms: d.antonyms || [],
        })),
        synonyms: m.synonyms || [],
      });
    }
  }

  return {
    word: raw.word || fallbackWord,
    phonetic,
    audioUrl,
    meanings,
    sourceUrl: raw.sourceUrls?.[0],
  };
};
