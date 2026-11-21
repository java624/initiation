import type { StudySessionStats } from '../../types';

export interface SessionResultProps {
  stats: StudySessionStats;
  total: number;
  onDone: () => void;
}
