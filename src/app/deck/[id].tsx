import { useLocalSearchParams } from 'expo-router';
import { DeckDetails } from '@/features/decks';

export default function DeckDetailsRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <DeckDetails deckId={id} />;
}
