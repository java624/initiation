import React, { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react-native';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { useStyles } from './TeacherSchedule.styles';
import { TeacherScheduleProps } from './TeacherSchedule.types';

const DAY_NAMES = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'нд'];

const getMonday = (d: Date): Date => {
  const date = new Date(d);
  const day = date.getDay() || 7;
  date.setDate(date.getDate() - day + 1);
  date.setHours(0, 0, 0, 0);
  return date;
};

export const TeacherSchedule = ({ lessons }: TeacherScheduleProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();

  const [weekStart, setWeekStart] = useState<Date>(() => getMonday(new Date()));
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(() => {
    const today = new Date().getDay();
    return today === 0 ? 6 : today - 1;
  });
  const [viewMode, setViewMode] = useState<'week' | 'day'>('week');

  const weekDays = useMemo(() => {
    return Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(weekStart);
      d.setDate(weekStart.getDate() + i);
      return d;
    });
  }, [weekStart]);

  const periodLabel = useMemo(() => {
    const startDay = weekDays[0].getDate();
    const endDay = weekDays[6].getDate();
    const month = weekDays[6].toLocaleString('uk-UA', { month: 'short' });
    const year = weekDays[6].getFullYear();
    return `${startDay} — ${endDay} ${month} ${year} р.`;
  }, [weekDays]);

  const handlePrevWeek = () => {
    setWeekStart((prev) => {
      const d = new Date(prev);
      d.setDate(prev.getDate() - 7);
      return d;
    });
  };

  const handleNextWeek = () => {
    setWeekStart((prev) => {
      const d = new Date(prev);
      d.setDate(prev.getDate() + 7);
      return d;
    });
  };

  const handleToday = () => {
    setWeekStart(getMonday(new Date()));
    const today = new Date().getDay();
    setSelectedDayIndex(today === 0 ? 6 : today - 1);
  };

  const activeDay = weekDays[selectedDayIndex];

  // Фільтрація уроків за обраним днем чи тижнем
  const displayedLessons = useMemo(() => {
    return lessons.filter((l) => {
      const lDate = new Date(l.start_time);
      if (viewMode === 'day') {
        return lDate.toDateString() === activeDay.toDateString();
      }
      return lDate >= weekDays[0] && lDate <= new Date(weekDays[6].getTime() + 86400000 - 1);
    });
  }, [lessons, viewMode, activeDay, weekDays]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <CalendarIcon size={20} color={colors.accent} />
          <Text style={styles.title}>{t('teacher.scheduleTitle')}</Text>
        </View>
        <Text style={styles.subtitle}>{t('teacher.scheduleSubtitle')}</Text>
      </View>

      {/* Панель навігації */}
      <View style={styles.controlsRow}>
        <View style={styles.navGroup}>
          <Pressable style={styles.navArrowBtn} onPress={handlePrevWeek} accessibilityRole="button">
            <ChevronLeft size={16} color={colors.textPrimary} />
          </Pressable>
          <Pressable style={styles.navArrowBtn} onPress={handleNextWeek} accessibilityRole="button">
            <ChevronRight size={16} color={colors.textPrimary} />
          </Pressable>
          <Pressable style={styles.todayBtn} onPress={handleToday} accessibilityRole="button">
            <Text style={styles.todayBtnText}>{t('teacher.today')}</Text>
          </Pressable>
        </View>

        <Text style={styles.periodLabel}>{periodLabel}</Text>

        <View style={styles.toggleGroup}>
          <Pressable
            style={[styles.toggleBtn, viewMode === 'week' && styles.toggleBtnActive]}
            onPress={() => setViewMode('week')}
          >
            <Text style={[styles.toggleBtnText, viewMode === 'week' && styles.toggleBtnTextActive]}>
              {t('teacher.viewWeek')}
            </Text>
          </Pressable>
          <Pressable
            style={[styles.toggleBtn, viewMode === 'day' && styles.toggleBtnActive]}
            onPress={() => setViewMode('day')}
          >
            <Text style={[styles.toggleBtnText, viewMode === 'day' && styles.toggleBtnTextActive]}>
              {t('teacher.viewDay')}
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Рядок днів тижня */}
      <View style={styles.daysRow}>
        {weekDays.map((d, index) => {
          const isSelected = selectedDayIndex === index;
          const dayLessons = lessons.filter(
            (l) => new Date(l.start_time).toDateString() === d.toDateString(),
          );
          const dateStr = d.toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit' });

          return (
            <Pressable
              key={d.toISOString()}
              style={[styles.dayCol, isSelected && styles.dayColSelected]}
              onPress={() => setSelectedDayIndex(index)}
            >
              <Text style={[styles.dayName, isSelected && styles.dayNameSelected]}>
                {DAY_NAMES[index]}
              </Text>
              <Text style={[styles.dayDate, isSelected && styles.dayDateSelected]}>{dateStr}</Text>
              {dayLessons.length > 0 ? <View style={styles.dayLessonDot} /> : null}
            </Pressable>
          );
        })}
      </View>

      {/* Список занять */}
      <View style={styles.lessonsList}>
        {displayedLessons.length > 0 ? (
          displayedLessons.map((lesson) => {
            const timeStr = `${new Date(lesson.start_time).toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' })} – ${new Date(lesson.end_time).toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' })}`;
            return (
              <View key={`lesson-${lesson.id}`} style={styles.lessonCard}>
                <View style={styles.lessonInfo}>
                  <Text style={styles.lessonTitle}>{lesson.title}</Text>
                  {lesson.student_name ? (
                    <Text style={styles.lessonStudent}>Учень: {lesson.student_name}</Text>
                  ) : null}
                </View>
                <View style={styles.lessonTimeBadge}>
                  <Text style={styles.lessonTime}>{timeStr}</Text>
                  <View style={styles.lessonStatusPill}>
                    <Text style={styles.lessonStatusText}>{lesson.status}</Text>
                  </View>
                </View>
              </View>
            );
          })
        ) : (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>{t('teacher.noLessonsDayTitle')}</Text>
            <Text style={styles.emptyDesc}>{t('teacher.noLessonsDayDesc')}</Text>
          </View>
        )}
      </View>
    </View>
  );
};
