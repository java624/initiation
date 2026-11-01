import { DeckWithStats } from '../../types';

export interface DeckCardProps {
  deck: DeckWithStats;
  onPress: (id: string) => void;
  onDelete: (id: string) => void;
}
