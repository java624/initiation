import { TeacherLesson } from '@/features/dashboard/services/dashboard.api';

export interface TeacherHeroCardProps {
  lesson: TeacherLesson | null;
  onOpenLesson?: (lesson: TeacherLesson) => void;
}
