import React from 'react';
import { Pressable, View } from 'react-native';
import { ChevronRight, Globe, LogOut, Moon, Settings, Sun } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Text } from '@/shared/ui/Text';
import { useTheme, useThemeController } from '@/theme';
import { ProfileAppSettingsCardProps } from './ProfileAppSettingsCard.types';
import { useStyles } from './ProfileAppSettingsCard.styles';

export const ProfileAppSettingsCard = ({ onSignOut }: ProfileAppSettingsCardProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { isDark, setMode } = useThemeController();
  const { t, i18n } = useTranslation();

  const handleToggleTheme = () => {
    setMode(isDark ? 'light' : 'dark');
  };

  const handleToggleLanguage = () => {
    const nextLang = i18n.language === 'uk' ? 'en' : 'uk';
    i18n.changeLanguage(nextLang);
  };

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <View style={styles.iconBox}>
          <Settings size={16} color={colors.accent} />
        </View>
        <Text style={styles.title}>{t('profile.appSettings')}</Text>
      </View>

      <View style={styles.listGroup}>
        {/* Перемикач теми */}
        <Pressable
          style={styles.rowItem}
          onPress={handleToggleTheme}
          accessibilityRole="button"
          accessibilityLabel={t('profile.theme')}
        >
          <View style={styles.rowLeft}>
            {isDark ? (
              <Moon size={16} color={colors.accent} />
            ) : (
              <Sun size={16} color={colors.accent} />
            )}
            <Text style={styles.rowLabel}>{t('profile.theme')}</Text>
          </View>
          <View style={styles.rowPill}>
            <Text style={styles.rowPillText}>
              {isDark ? t('profile.themeDark') : t('profile.themeLight')}
            </Text>
          </View>
        </Pressable>

        <View style={styles.divider} />

        {/* Перемикач мови */}
        <Pressable
          style={styles.rowItem}
          onPress={handleToggleLanguage}
          accessibilityRole="button"
          accessibilityLabel={t('profile.language')}
        >
          <View style={styles.rowLeft}>
            <Globe size={16} color={colors.accent} />
            <Text style={styles.rowLabel}>{t('profile.language')}</Text>
          </View>
          <View style={styles.rowPill}>
            <Text style={styles.rowPillText}>{i18n.language?.toUpperCase() || 'UK'}</Text>
          </View>
        </Pressable>

        <View style={styles.divider} />

        {/* Вихід з акаунту */}
        <Pressable
          style={styles.logoutRow}
          onPress={onSignOut}
          accessibilityRole="button"
          accessibilityLabel={t('profile.logout')}
        >
          <View style={styles.rowLeft}>
            <LogOut size={16} color={colors.danger} />
            <Text style={styles.logoutText}>{t('profile.logout')}</Text>
          </View>
          <ChevronRight size={16} color={colors.textTertiary} />
        </Pressable>
      </View>
    </View>
  );
};
