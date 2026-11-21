import React from 'react';
import { Pressable, View } from 'react-native';
import { Check, Send, Unlink, X } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { TelegramNotificationsCardProps } from './TelegramNotificationsCard.types';
import { useStyles } from './TelegramNotificationsCard.styles';

export const TelegramNotificationsCard = ({
  isConnected,
  onUnlink,
  isUnlinking,
}: TelegramNotificationsCardProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      {/* Шапка: іконка, заголовок та бейдж */}
      <View style={styles.headerRow}>
        <View style={styles.iconBox}>
          <Send size={18} color={colors.accent} />
        </View>

        <View style={styles.headerTextCol}>
          <Text style={styles.title} numberOfLines={1}>
            {t('profile.telegramTitle')}
          </Text>
          <View style={[styles.badgePill, !isConnected && styles.badgePillInactive]}>
            {isConnected ? (
              <Check size={11} color={colors.success} />
            ) : (
              <X size={11} color={colors.textTertiary} />
            )}
            <Text style={[styles.badgeText, !isConnected && styles.badgeTextInactive]}>
              {isConnected ? t('profile.telegramConnected') : t('profile.telegramNotConnected')}
            </Text>
          </View>
        </View>
      </View>

      <Text style={styles.description}>
        {isConnected ? t('profile.telegramDesc') : t('profile.telegramNotConnectedDesc')}
      </Text>

      {/* Рядок статусу бота */}
      <View style={styles.statusRow}>
        <View style={styles.botInfo}>
          <View style={[styles.dot, !isConnected && styles.dotInactive]} />
          <Text style={styles.botText} numberOfLines={1}>
            {isConnected ? t('profile.telegramBotActive') : t('profile.telegramBotInactive')}
          </Text>
        </View>

        {isConnected && (
          <Pressable
            style={styles.unlinkButton}
            onPress={onUnlink}
            disabled={isUnlinking}
            accessibilityRole="button"
            accessibilityLabel={t('profile.unlink')}
          >
            <Unlink size={12} color={colors.danger} />
            <Text style={styles.unlinkText}>{t('profile.unlink')}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};
