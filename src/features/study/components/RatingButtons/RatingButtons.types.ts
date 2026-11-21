import type { Rating } from '../../types';

export interface RatingButtonsProps {
  onRate: (rating: Rating) => void;
}
