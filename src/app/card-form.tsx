import { useLocalSearchParams } from 'expo-router';
import { CardForm } from '@/features/cards';

export default function CardFormRoute() {
  const { deckId, id } = useLocalSearchParams<{ deckId: string; id?: string }>();
  return <CardForm deckId={deckId} cardId={id} />;
}
