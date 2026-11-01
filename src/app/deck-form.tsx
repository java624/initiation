import { useLocalSearchParams } from 'expo-router';
import { DeckForm } from '@/features/decks';

export default function DeckFormRoute() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  return <DeckForm deckId={id} />;
}
