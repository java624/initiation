import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { DEFAULT_CARD_VALUES } from '../../constants';
import { useCard } from '../../hooks/useCards';
import { useCreateCard, useUpdateCard } from '../../hooks/useCardMutations';
import { CardFormValues, cardSchema } from '../../schemas/card.schema';

export const useCardForm = (deckId: string, cardId?: string) => {
  const router = useRouter();
  const { t } = useTranslation();
  const { card } = useCard(deckId, cardId);
  const createCard = useCreateCard(deckId);
  const updateCard = useUpdateCard();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<CardFormValues>({
    resolver: zodResolver(cardSchema),
    defaultValues: DEFAULT_CARD_VALUES,
  });

  // Підставляємо дані картки при редагуванні
  useEffect(() => {
    if (card) {
      reset({ front: card.front, back: card.back, example: card.example ?? '' });
    }
  }, [card, reset]);

  const save = async (values: CardFormValues, keepOpen: boolean) => {
    setSubmitError(null);
    try {
      if (cardId) {
        await updateCard.mutateAsync({ id: cardId, input: values });
      } else {
        await createCard.mutateAsync(values);
      }
      if (keepOpen) {
        reset(DEFAULT_CARD_VALUES);
      } else {
        router.back();
      }
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : t('common.error'));
    }
  };

  return {
    control,
    isSubmitting,
    isEdit: Boolean(cardId),
    submitError,
    onSubmit: handleSubmit((values) => save(values, false)),
    onSubmitAndNext: handleSubmit((values) => save(values, true)),
    handleClose: () => router.back(),
  };
};
