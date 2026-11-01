import { z } from 'zod';
import { CARD_LIMITS } from '../constants';

// Повідомлення це ключі перекладу, UI показує їх через t()
export const cardSchema = z.object({
  front: z
    .string()
    .trim()
    .min(1, 'validation.required')
    .max(CARD_LIMITS.TEXT_MAX, 'card.textTooLong'),
  back: z
    .string()
    .trim()
    .min(1, 'validation.required')
    .max(CARD_LIMITS.TEXT_MAX, 'card.textTooLong'),
  example: z.string().trim().max(CARD_LIMITS.TEXT_MAX, 'card.textTooLong'),
});

export type CardFormValues = z.infer<typeof cardSchema>;
