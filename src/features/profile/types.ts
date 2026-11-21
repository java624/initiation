export interface StudentProfileDetails {
  id: string;
  email: string;
  fullName: string;
  firstName: string;
  lastName: string;
  birthDate: string | null;
  avatarUrl: string | null;
  role: 'student' | 'teacher' | 'admin';
  lessonsBalance: number;
  learningLanguage: string;
  planType: string | null;
  createdAt: string;
  telegramChatId: number | null;
  isTelegramConnected: boolean;
  teacherName: string;
}

export interface UpdateProfileInput {
  firstName: string;
  lastName: string;
  birthDate?: string | null;
}
