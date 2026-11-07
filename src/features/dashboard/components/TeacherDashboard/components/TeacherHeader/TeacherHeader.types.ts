export interface TeacherHeaderProps {
  name: string;
  email?: string;
  avatarUrl?: string;
  onSignOut?: () => void;
}
