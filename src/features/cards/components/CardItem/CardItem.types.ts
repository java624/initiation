import { Card } from '../../types';

export interface CardItemProps {
  card: Card;
  onPress: (id: string) => void;
  onDelete: (id: string) => void;
}
