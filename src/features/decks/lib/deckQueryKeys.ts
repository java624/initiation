import { QUERY_KEYS } from '@/shared/constants';

export const deckListKey = (userId?: string) => [...QUERY_KEYS.DECKS, 'list', userId] as const;
