export type StudySessionScreenStatus = 'loading' | 'error' | 'empty' | 'active' | 'completed';

export interface StudySessionScreenProps {
  deckId: string;
  dailyGoal?: number;
  /** Вихід із сесії: «Готово» після підсумку або «Назад» з порожнього стану */
  onFinish: () => void;
}
