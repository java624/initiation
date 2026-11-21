import { supabase } from '@/shared/lib/supabase';
import { StudentProfileDetails, UpdateProfileInput } from '../types';

export const profileApi = {
  async getStudentProfile(userId: string): Promise<StudentProfileDetails> {
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (error) {
      throw new Error(error.message);
    }

    let teacherName = 'Кирило'; // Типовий закріплений викладач NovaFlow за замовчуванням
    try {
      const { data: lessonWithTeacher } = await supabase
        .from('lessons')
        .select('teacher_id')
        .eq('student_id', userId)
        .not('teacher_id', 'is', null)
        .order('start_time', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (lessonWithTeacher?.teacher_id) {
        const { data: teacherProfile } = await supabase
          .from('profiles')
          .select('full_name, first_name, last_name')
          .eq('id', lessonWithTeacher.teacher_id)
          .maybeSingle();

        if (teacherProfile) {
          teacherName =
            teacherProfile.first_name ||
            teacherProfile.full_name?.split(' ')[0] ||
            teacherProfile.full_name ||
            teacherName;
        }
      }
    } catch {
      // Якщо таблиці lessons немає або сталася помилка — використовуємо значення за замовчуванням
    }

    const firstName = profile?.first_name || profile?.full_name?.split(' ')[0] || '';
    const lastName = profile?.last_name || profile?.full_name?.split(' ').slice(1).join(' ') || '';
    const fullName =
      profile?.full_name?.trim() ||
      [firstName, lastName].filter(Boolean).join(' ').trim() ||
      'Студент';

    const balance = profile?.lessons_balance ?? profile?.lessons_left ?? 0;
    const isTelegramConnected = profile?.telegram_chat_id != null;

    return {
      id: userId,
      email: profile?.email || '',
      fullName,
      firstName,
      lastName,
      birthDate: profile?.birth_date || null,
      avatarUrl: profile?.avatar_url || null,
      role: (profile?.role as 'student' | 'teacher' | 'admin') || 'student',
      lessonsBalance: balance,
      learningLanguage: profile?.learning_language || profile?.language_focus || 'english',
      planType: profile?.plan_type || null,
      createdAt: profile?.created_at || new Date().toISOString(),
      telegramChatId: profile?.telegram_chat_id ? Number(profile.telegram_chat_id) : null,
      isTelegramConnected,
      teacherName,
    };
  },

  async updateStudentProfile(userId: string, input: UpdateProfileInput): Promise<void> {
    const fullName = [input.firstName.trim(), input.lastName?.trim()].filter(Boolean).join(' ');

    const { error } = await supabase
      .from('profiles')
      .update({
        first_name: input.firstName.trim(),
        last_name: input.lastName?.trim() || '',
        full_name: fullName,
        birth_date: input.birthDate || null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId);

    if (error) {
      throw new Error(error.message);
    }
  },

  async unlinkTelegram(userId: string): Promise<void> {
    const { error } = await supabase
      .from('profiles')
      .update({
        telegram_chat_id: null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId);

    if (error) {
      throw new Error(error.message);
    }
  },
};
