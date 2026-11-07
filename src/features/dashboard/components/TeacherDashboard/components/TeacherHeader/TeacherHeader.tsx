import React from 'react';
import { Pressable, View } from 'react-native';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import { LogOut, Moon, Sun } from 'lucide-react-native';
import { Text } from '@/shared/ui/Text';
import { useTheme, useThemeController } from '@/theme';
import { useAuth } from '@/features/auth';
import { useStyles } from './TeacherHeader.styles';
import { TeacherHeaderProps } from './TeacherHeader.types';

export const TeacherHeader = ({ name, email, avatarUrl, onSignOut }: TeacherHeaderProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { signOut } = useAuth();
  const { isDark, setMode } = useThemeController();

  const handleToggleTheme = () => {
    setMode(isDark ? 'light' : 'dark');
  };

  const handleLogout = async () => {
    await signOut();
    onSignOut?.();
  };

  const initials = (name || email || '?')
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => s[0])
    .join('')
    .toUpperCase();

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <View style={styles.brandBlock}>
          <View style={styles.brandRow}>
            <Text style={styles.brandName}>{t('common.appName')}</Text>
          </View>
          <View style={styles.hubBadge}>
            <Text style={styles.hubBadgeText}>{t('teacher.badge')}</Text>
          </View>
        </View>

        <View style={styles.actionsRow}>
          <Pressable
            style={styles.iconBtn}
            onPress={handleToggleTheme}
            accessibilityRole="button"
            accessibilityLabel={t('student.themeLight')}
          >
            {isDark ? (
              <Sun size={18} color={colors.warning} />
            ) : (
              <Moon size={18} color={colors.textSecondary} />
            )}
          </Pressable>

          <Pressable
            style={styles.iconBtn}
            onPress={handleLogout}
            accessibilityRole="button"
            accessibilityLabel={t('auth.logout')}
          >
            <LogOut size={18} color={colors.danger} />
          </Pressable>
        </View>
      </View>

      <View style={styles.greetingBlock}>
        <View style={styles.greetingTexts}>
          <Text style={styles.greetingTitle}>{t('teacher.greeting', { name })} 👋</Text>
          <Text style={styles.greetingSubtitle}>{t('teacher.subtitle')}</Text>
        </View>
        <View style={styles.avatar}>
          {avatarUrl ? (
            <Image source={{ uri: avatarUrl }} style={styles.avatarImage} contentFit="cover" />
          ) : (
            <Text style={styles.avatarText}>{initials}</Text>
          )}
        </View>
      </View>
    </View>
  );
};
