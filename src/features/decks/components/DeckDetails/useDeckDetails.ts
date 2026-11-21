import { useRouter } from 'expo-router';
import { ROUTES } from '@/shared/constants';
import { useDeck } from '../../hooks/useDecks';

export const useDeckDetails = (deckId: string) => {
  const router = useRouter();
  const { deck, isLoading } = useDeck(deckId);

  const handleBack = () => {
    router.back();
  };

  const handleEdit = () => {
    router.push({ pathname: ROUTES.DECK_FORM, params: { id: deckId } });
  };

  const handleStudy = () => {
    router.push({ pathname: ROUTES.STUDY_SESSION as any, params: { deckId } });
  };

  return { deck, isLoading, handleBack, handleEdit, handleStudy };
};
