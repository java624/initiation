import type { Rating } from '../../types';

export interface StudyCardProps {
  question: string;
  answer: string;
  onRate: (rating: Rating) => void;
}
