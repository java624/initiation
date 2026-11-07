import React from 'react';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Clock, User as UserIcon } from 'lucide-react-native';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { useStyles } from './TeacherHeroCard.styles';
import { TeacherHeroCardProps } from './TeacherHeroCard.types';

export const TeacherHeroCard = ({ lesson, onOpenLesson }: TeacherHeroCardProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();

  const hasLesson = Boolean(lesson);

  const formattedTime = lesson
    ? new Date(lesson.start_time).toLocaleTimeString('uk-UA', {
        hour: '2-digit',
        minute: '2-digit',
      }) +
      ' – ' +
      new Date(lesson.end_time).toLocaleTimeString('uk-UA', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : '';

  return (
    <View style={styles.card}>
      <View style={styles.topAccentBar} />

      <View style={styles.content}>
        <View style={styles.badgeRow}>
          <View style={styles.statusDot} />
          <Text style={styles.badgeText}>{t('teacher.nextLesson')}</Text>
        </View>

        {hasLesson && lesson ? (
          <View style={styles.bodyBlock}>
            <Text style={styles.title}>{lesson.title}</Text>
            <View style={styles.lessonMetaRow}>
              {lesson.student_name ? (
                <View style={styles.metaItem}>
                  <UserIcon size={16} color={colors.textSecondary} />
                  <Text style={styles.metaText}>{lesson.student_name}</Text>
                </View>
              ) : null}
              <View style={styles.metaItem}>
                <Clock size={16} color={colors.textSecondary} />
                <Text style={styles.metaText}>{formattedTime}</Text>
              </View>
            </View>

            {onOpenLesson ? (
              <View style={styles.actionRow}>
                <Pressable
                  style={styles.actionButton}
                  onPress={() => onOpenLesson(lesson)}
                  accessibilityRole="button"
                >
                  <Text style={styles.actionButtonText}>{t('teacher.openLesson')}</Text>
                  <ArrowRight size={16} color={colors.onAccent} />
                </Pressable>
              </View>
            ) : null}
          </View>
        ) : (
          <View style={styles.bodyBlock}>
            <Text style={styles.title}>{t('teacher.noNextLessonTitle')}</Text>
            <Text style={styles.subtitle}>{t('teacher.noNextLessonDesc')}</Text>
          </View>
        )}
      </View>
    </View>
  );
};
