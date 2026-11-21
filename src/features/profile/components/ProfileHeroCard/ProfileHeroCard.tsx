import React from 'react';
import { View } from 'react-native';
import { Image } from 'expo-image';
import { Calendar, Globe, GraduationCap, Sparkles, Zap } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Text } from '@/shared/ui/Text';
import { formatDateToDisplay } from '@/shared/utils';
import { useTheme } from '@/theme';
import { ProfileHeroCardProps } from './ProfileHeroCard.types';
import { useStyles } from './ProfileHeroCard.styles';

export const ProfileHeroCard = ({ profile }: ProfileHeroCardProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();

  const initials = (profile.fullName || profile.email || '?')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <View style={styles.container}>
      {/* Верхній блок: Аватар з кільцем + Ім'я + Бейдж */}
      <View style={styles.topRow}>
        <View style={styles.avatarRing}>
          <View style={styles.avatarContainer}>
            {profile.avatarUrl ? (
              <Image
                source={{ uri: profile.avatarUrl }}
                style={styles.avatarImage}
                contentFit="cover"
              />
            ) : (
              <Text style={styles.avatarInitials}>{initials}</Text>
            )}
          </View>
        </View>

        <View style={styles.nameWrapper}>
          <Text style={styles.fullName} numberOfLines={1}>
            {profile.fullName || profile.email}
          </Text>
          <View style={styles.studentBadgePill}>
            <Sparkles size={11} color={colors.accent} />
            <Text style={styles.studentBadgeText}>{t('profile.studentBadge')}</Text>
          </View>
        </View>
      </View>

      <View style={styles.divider} />

      {/* 4 картки-параметри (2x2) */}
      <View style={styles.grid}>
        {/* 1. Викладач */}
        <View style={styles.gridItem}>
          <View style={styles.iconBox}>
            <GraduationCap size={16} color={colors.accent} />
          </View>
          <View style={styles.itemTextCol}>
            <Text style={styles.itemLabel}>{t('profile.teacherLabel')}</Text>
            <Text style={styles.itemValue} numberOfLines={1}>
              {profile.teacherName}
            </Text>
          </View>
        </View>

        {/* 2. Дата реєстрації */}
        <View style={styles.gridItem}>
          <View style={styles.iconBox}>
            <Calendar size={16} color={colors.warning} />
          </View>
          <View style={styles.itemTextCol}>
            <Text style={styles.itemLabel}>{t('profile.registeredDateLabel')}</Text>
            <Text style={styles.itemValue} numberOfLines={1}>
              {formatDateToDisplay(profile.createdAt)}
            </Text>
          </View>
        </View>

        {/* 3. Баланс уроків */}
        <View style={styles.gridItem}>
          <View style={styles.iconBox}>
            <Zap size={16} color={colors.accent} />
          </View>
          <View style={styles.itemTextCol}>
            <Text style={styles.itemLabel}>{t('profile.balanceLabel')}</Text>
            <Text style={styles.itemValue} numberOfLines={1}>
              {profile.lessonsBalance}
            </Text>
          </View>
        </View>

        {/* 4. Мова навчання */}
        <View style={styles.gridItem}>
          <View style={styles.iconBox}>
            <Globe size={16} color={colors.success} />
          </View>
          <View style={styles.itemTextCol}>
            <Text style={styles.itemLabel}>{t('profile.languageLabel')}</Text>
            <Text style={styles.itemValue} numberOfLines={1}>
              {profile.learningLanguage}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};
