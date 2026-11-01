import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { DECK_ICON_KEYS, DEFAULT_DECK_VALUES, DeckColorKey, DeckIconKey } from '../../constants';
import { useDeck } from '../../hooks/useDecks';
import { useCreateDeck, useUpdateDeck } from '../../hooks/useDeckMutations';
import { DeckFormValues, deckSchema } from '../../schemas/deck.schema';

export const useDeckForm = (deckId?: string) => {
  const router = useRouter();
  const { t } = useTranslation();
  const { deck } = useDeck(deckId);
  const createDeck = useCreateDeck();
  const updateDeck = useUpdateDeck();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { isSubmitting },
  } = useForm<DeckFormValues>({
    resolver: zodResolver(deckSchema),
    defaultValues: DEFAULT_DECK_VALUES,
  });

  const color = useWatch({ control, name: 'color' });
  const icon = useWatch({ control, name: 'icon' });

  // Підставляємо дані колоди при редагуванні
  useEffect(() => {
    if (deck) {
      reset({
        name: deck.name,
        description: deck.description ?? '',
        color: deck.color,
        icon: deck.icon,
      });
    }
  }, [deck, reset]);

  const setColor = (value: DeckColorKey) => setValue('color', value, { shouldDirty: true });
  const setIcon = (value: DeckIconKey) => setValue('icon', value, { shouldDirty: true });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      if (deckId) {
        await updateDeck.mutateAsync({ id: deckId, input: values });
      } else {
        await createDeck.mutateAsync(values);
      }
      router.back();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : t('common.error'));
    }
  });

  return {
    control,
    color,
    icon: DECK_ICON_KEYS.includes(icon) ? icon : DEFAULT_DECK_VALUES.icon,
    setColor,
    setIcon,
    onSubmit,
    isSubmitting,
    isEdit: Boolean(deckId),
    submitError,
    handleClose: () => router.back(),
  };
};
