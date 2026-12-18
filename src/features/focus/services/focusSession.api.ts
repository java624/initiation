import { supabase } from '@/shared/lib/supabase';

const MS_IN_MINUTE = 60_000;

/** Зберігає завершену сесію фокусу в таблицю focus_sessions. */
export async function saveFocusSession(durationMinutes: number, finishedAt: number) {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase.from('focus_sessions').insert({
      user_id: user.id,
      duration_minutes: durationMinutes,
      completed: true,
      started_at: new Date(finishedAt - durationMinutes * MS_IN_MINUTE).toISOString(),
      finished_at: new Date(finishedAt).toISOString(),
    });

    if (error) {
      console.error('Помилка збереження сесії фокусу:', error.message);
    }
  } catch (err) {
    console.error('Непередбачена помилка:', err);
  }
}
