export const QUERY_KEYS = {
  studyCards: (deckId: string) => ['study', 'cards', deckId] as const,
} as const;
