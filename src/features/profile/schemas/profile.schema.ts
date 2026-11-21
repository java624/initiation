import { z } from 'zod';

export const updateProfileSchema = z.object({
  firstName: z.string().min(1, "Введіть ім'я"),
  lastName: z.string().optional().default(''),
  birthDate: z.string().optional().nullable(),
});

export type UpdateProfileSchemaType = z.infer<typeof updateProfileSchema>;
