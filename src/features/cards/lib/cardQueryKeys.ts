import { QUERY_KEYS } from '@/shared/constants';

export const cardListKey = (deckId?: string) => [...QUERY_KEYS.CARDS, 'list', deckId] as const;
