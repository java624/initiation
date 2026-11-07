import React from 'react';
import { Linking, Pressable, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { ExternalLink, Globe } from 'lucide-react-native';
import { Screen } from '@/shared/ui/Screen';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { useAuth } from '@/features/auth';
import { useDashboardData } from '../../hooks/useDashboardData';
import { TeacherLesson } from '../../services/dashboard.api';
import { TeacherHeader } from './components/TeacherHeader';
import { TeacherHeroCard } from './components/TeacherHeroCard';
import { TeacherSchedule } from './components/TeacherSchedule';
import { TeacherStatCards } from './components/TeacherStatCards';
import { TeacherStudentsList } from './components/TeacherStudentsList';
import { useStyles } from './TeacherDashboard.styles';
import { TeacherDashboardProps } from './TeacherDashboard.types';

const TEACHER_WEB_URL = 'https://novaflow-school.com/teacher';

const enter = (index: number) => FadeInDown.delay(index * 60).duration(400);

export const TeacherDashboard = ({ onSignOut }: TeacherDashboardProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { user } = useAuth();
  const { teacherData } = useDashboardData();

  const handleOpenWeb = () => {
    Linking.openURL(TEACHER_WEB_URL).catch(() => undefined);
  };

  const handleOpenLesson = (lesson: TeacherLesson) => {
    // Відкриваємо веб-кабінет або посилання уроку
    Linking.openURL(TEACHER_WEB_URL).catch(() => undefined);
  };

  const teacherName = user?.fullName || user?.name || user?.email?.split('@')[0] || 'Викладач';

  return (
    <Screen scrollable>
      <View style={styles.container}>
        {/* Фіолетове розсіяне сяйво за шапкою */}
        <LinearGradient
          colors={[colors.accentGlow, colors.transparent]}
          style={styles.glow}
          pointerEvents="none"
        />

        {/* 1. Шапка з вітанням, аватаром та кнопками */}
        <Animated.View entering={enter(1)}>
          <TeacherHeader
            name={teacherName}
            email={user?.email}
            avatarUrl={user?.avatarUrl}
            onSignOut={onSignOut}
          />
        </Animated.View>

        {/* 2. Картка "Наступний урок" з зеленим акцентом */}
        <Animated.View entering={enter(2)}>
          <TeacherHeroCard
            lesson={teacherData?.nextLesson ?? null}
            onOpenLesson={handleOpenLesson}
          />
        </Animated.View>

        {/* 3. Статистичні картки: Активні учні, Занять цього тижня тощо */}
        <Animated.View entering={enter(3)}>
          <TeacherStatCards
            studentsCount={teacherData?.studentsCount ?? 6}
            weekLessonsCount={teacherData?.weekLessonsCount ?? 0}
            pendingHomeworks={teacherData?.pendingHomeworksToCheck ?? 0}
            myPacketsCount={teacherData?.myPacketsCount ?? 0}
          />
        </Animated.View>

        {/* 4. Загальний розклад викладача з календарем */}
        <Animated.View entering={enter(4)}>
          <TeacherSchedule
            lessons={teacherData?.allLessons ?? teacherData?.upcomingLessons ?? []}
          />
        </Animated.View>

        {/* 5. Список "Мої Учні" */}
        <Animated.View entering={enter(5)}>
          <TeacherStudentsList students={teacherData?.studentsList ?? []} />
        </Animated.View>

        {/* 6. Посилання на повний вебкабінет */}
        <Animated.View entering={enter(6)}>
          <Pressable style={styles.webLinkCard} onPress={handleOpenWeb} accessibilityRole="button">
            <View style={styles.webLinkInfo}>
              <View style={styles.webLinkIconBox}>
                <Globe size={20} color={colors.accent} />
              </View>
              <View style={styles.webLinkTexts}>
                <Text style={styles.webLinkTitle}>{t('teacher.webDashboard')}</Text>
                <Text style={styles.webLinkDesc}>novaflow-school.com/teacher</Text>
              </View>
            </View>
            <ExternalLink size={18} color={colors.textSecondary} />
          </Pressable>
        </Animated.View>
      </View>
    </Screen>
  );
};
