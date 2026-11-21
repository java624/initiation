export interface WordDefinition {
  definition: string;
  example?: string;
  synonyms?: string[];
  antonyms?: string[];
}

export interface WordMeaning {
  partOfSpeech: string;
  definitions: WordDefinition[];
  synonyms?: string[];
}

export interface DictionaryEntry {
  word: string;
  phonetic?: string;
  audioUrl?: string;
  meanings: WordMeaning[];
  sourceUrl?: string;
}

export interface AddToDeckPayload {
  deckId: string;
  front: string;
  back: string;
  example?: string;
}
