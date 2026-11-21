import React from 'react';
import { Pressable, View } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { WordLookupHeaderProps } from './WordLookupHeader.types';
import { useStyles } from './WordLookupHeader.styles';

export const WordLookupHeader = ({ onBack }: WordLookupHeaderProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      {onBack && (
        <Pressable
          style={styles.backButton}
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel={t('dictionary.back')}
        >
          <ArrowLeft size={18} color={colors.textPrimary} />
        </Pressable>
      )}
      <View style={styles.textCol}>
        <Text style={styles.title}>{t('dictionary.title')}</Text>
        <Text style={styles.subtitle}>{t('dictionary.subtitle')}</Text>
      </View>
    </View>
  );
};
