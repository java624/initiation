import { z } from 'zod';
import { DECK_COLOR_KEYS, DECK_ICON_KEYS, DECK_LIMITS } from '../constants';

// Повідомлення це ключі перекладу, UI показує їх через t()
export const deckSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'validation.required')
    .max(DECK_LIMITS.NAME_MAX, 'deck.nameTooLong'),
  description: z.string().trim().max(DECK_LIMITS.DESCRIPTION_MAX, 'deck.descriptionTooLong'),
  color: z.enum(DECK_COLOR_KEYS),
  icon: z.enum(DECK_ICON_KEYS),
});

export type DeckFormValues = z.infer<typeof deckSchema>;
