import React from 'react';
import { View } from 'react-native';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import { Users } from 'lucide-react-native';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { useStyles } from './TeacherStudentsList.styles';
import { TeacherStudentsListProps } from './TeacherStudentsList.types';

export const TeacherStudentsList = ({ students }: TeacherStudentsListProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Users size={20} color={colors.accent} />
          <Text style={styles.title}>{t('teacher.studentsTitle')}</Text>
        </View>
        <Text style={styles.subtitle}>{t('teacher.studentsSubtitle')}</Text>
      </View>

      <View style={styles.list}>
        {students.length > 0 ? (
          students.map((s) => {
            const initials = s.name
              .split(/\s+/)
              .slice(0, 2)
              .map((p: string) => p[0])
              .join('')
              .toUpperCase();

            return (
              <View key={`student-${s.id}`} style={styles.studentCard}>
                <View style={styles.studentInfo}>
                  <View style={styles.avatar}>
                    {s.avatar_url ? (
                      <Image
                        source={{ uri: s.avatar_url }}
                        style={styles.avatarImage}
                        contentFit="cover"
                      />
                    ) : (
                      <Text style={styles.avatarText}>{initials}</Text>
                    )}
                  </View>
                  <View style={styles.texts}>
                    <Text style={styles.name}>{s.name}</Text>
                    <Text style={styles.course}>{s.learning_language || 'Англійська B2'}</Text>
                  </View>
                </View>

                <View style={styles.balancePill}>
                  <Text style={styles.balanceText}>
                    {t('teacher.studentLessonsBalance', { count: s.lessons_left })}
                  </Text>
                </View>
              </View>
            );
          })
        ) : (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>{t('teacher.noStudentsTitle')}</Text>
            <Text style={styles.emptyDesc}>{t('teacher.noStudentsDesc')}</Text>
          </View>
        )}
      </View>
    </View>
  );
};
