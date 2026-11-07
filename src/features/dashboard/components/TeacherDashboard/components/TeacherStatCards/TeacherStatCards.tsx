import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { BookOpen, Calendar, ClipboardCheck, GraduationCap } from 'lucide-react-native';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { useStyles } from './TeacherStatCards.styles';
import { TeacherStatCardsProps } from './TeacherStatCards.types';

export const TeacherStatCards = ({
  studentsCount,
  weekLessonsCount,
  pendingHomeworks = 0,
  myPacketsCount = 0,
}: TeacherStatCardsProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={styles.grid}>
      {/* 1. Активні учні */}
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <View style={styles.iconBoxPurple}>
            <GraduationCap size={22} color={colors.accent} />
          </View>
          <Text style={styles.label}>{t('teacher.activeStudents')}</Text>
        </View>
        <Text style={styles.value}>{studentsCount}</Text>
      </View>

      {/* 2. Занять цього тижня */}
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <View style={styles.iconBoxGreen}>
            <Calendar size={22} color={colors.success} />
          </View>
          <Text style={styles.label}>{t('teacher.weekLessons')}</Text>
        </View>
        <Text style={styles.value}>{weekLessonsCount}</Text>
      </View>

      {/* 3. ДЗ на перевірку */}
      {pendingHomeworks > 0 ? (
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <View style={styles.iconBoxAmber}>
              <ClipboardCheck size={22} color={colors.warning} />
            </View>
            <Text style={styles.label}>{t('teacher.pendingHomework')}</Text>
          </View>
          <Text style={styles.value}>{pendingHomeworks}</Text>
        </View>
      ) : null}

      {/* 4. Створених колод */}
      {myPacketsCount > 0 ? (
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <View style={styles.iconBoxSlate}>
              <BookOpen size={22} color={colors.textSecondary} />
            </View>
            <Text style={styles.label}>{t('teacher.createdDecks')}</Text>
          </View>
          <Text style={styles.value}>{myPacketsCount}</Text>
        </View>
      ) : null}
    </View>
  );
};
