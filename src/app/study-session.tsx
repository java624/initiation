import { useLocalSearchParams } from 'expo-router';
import { StudySessionScreen } from '@/features/study/components/StudySessionScreen';

export default function StudySessionRoute() {
  const { deckId } = useLocalSearchParams<{ deckId: string }>();
  return <StudySessionScreen deckId={deckId} />;
}
