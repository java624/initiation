import React from 'react';
import { View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/features/auth';
import { ErrorState } from '@/shared/ui/ErrorState';
import { Screen } from '@/shared/ui/Screen';
import { Skeleton } from '@/shared/ui/Skeleton';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { useStudentProfile } from '../../hooks/useStudentProfile';
import { ProfileAppSettingsCard } from '../ProfileAppSettingsCard';
import { ProfileEditForm } from '../ProfileEditForm';
import { ProfileHeroCard } from '../ProfileHeroCard';
import { TelegramNotificationsCard } from '../TelegramNotificationsCard';
import { StudentProfileViewProps } from './StudentProfileView.types';
import { useStyles } from './StudentProfileView.styles';

const enter = (index: number) => FadeInDown.delay(index * 70).duration(420);

export const StudentProfileView = ({ onSignOut }: StudentProfileViewProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { signOut } = useAuth();
  const {
    profile,
    isLoading,
    isUpdating,
    isUnlinking,
    error,
    refetch,
    updateProfile,
    unlinkTelegram,
  } = useStudentProfile();

  const handleSignOut = async () => {
    await signOut();
    onSignOut?.();
  };

  if (isLoading && !profile) {
    return (
      <Screen scrollable>
        <View style={styles.loadingContainer}>
          <Skeleton width="65%" height={32} />
          <Skeleton width="100%" height={240} />
          <Skeleton width="100%" height={280} />
          <Skeleton width="100%" height={160} />
        </View>
      </Screen>
    );
  }

  if (error && !profile) {
    return (
      <Screen>
        <ErrorState title={t('common.error')} message={error} onRetry={refetch} />
      </Screen>
    );
  }

  if (!profile) return null;

  const displayName = profile.firstName || profile.fullName?.split(' ')[0] || 'Студент';
  const headerInitials = displayName.slice(0, 2).toUpperCase();

  return (
    <Screen scrollable>
      {/* Фіолетове ембієнт-сяйво згори */}
      <LinearGradient
        colors={[colors.accentSubtle, colors.background]}
        style={styles.glow}
        pointerEvents="none"
      />

      <View style={styles.container}>
        {/* Шапка: привітання + аватар */}
        <Animated.View entering={enter(0)} style={styles.header}>
          <View style={styles.headerTextCol}>
            <Text style={styles.welcomeText}>
              {t('profile.welcomeBack', { name: displayName })}
            </Text>
            <Text style={styles.streamSubtitle}>{t('profile.streamSubtitle')}</Text>
          </View>
          <View style={styles.headerAvatarRing}>
            <View style={styles.headerAvatar}>
              {profile.avatarUrl ? (
                <Image
                  source={{ uri: profile.avatarUrl }}
                  style={styles.headerAvatarImage}
                  contentFit="cover"
                />
              ) : (
                <Text style={styles.headerAvatarInitials}>{headerInitials}</Text>
              )}
            </View>
          </View>
        </Animated.View>

        {/* 1. Головна картка студента з аватаром, ім'ям і 4 плашками */}
        <Animated.View entering={enter(1)}>
          <ProfileHeroCard profile={profile} />
        </Animated.View>

        {/* 2. Блок «Редагувати профіль» */}
        <Animated.View entering={enter(2)}>
          <ProfileEditForm profile={profile} onSubmit={updateProfile} isUpdating={isUpdating} />
        </Animated.View>

        {/* 3. Блок «Сповіщення в Telegram» */}
        <Animated.View entering={enter(3)}>
          <TelegramNotificationsCard
            isConnected={profile.isTelegramConnected}
            onUnlink={unlinkTelegram}
            isUnlinking={isUnlinking}
          />
        </Animated.View>

        {/* 4. Налаштування застосунку (Тема, Мова, Вихід) */}
        <Animated.View entering={enter(4)}>
          <ProfileAppSettingsCard onSignOut={handleSignOut} />
        </Animated.View>
      </View>
    </Screen>
  );
};
