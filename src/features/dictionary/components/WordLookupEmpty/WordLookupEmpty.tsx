import React from 'react';
import { Pressable, View } from 'react-native';
import { BookOpen } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { WordLookupEmptyProps } from './WordLookupEmpty.types';
import { useStyles } from './WordLookupEmpty.styles';

export const WordLookupEmpty = ({ onSelectWord, recentSearches }: WordLookupEmptyProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.iconBox}>
        <BookOpen size={28} color={colors.accent} />
      </View>

      <Text style={styles.title}>{t('dictionary.emptyTitle')}</Text>
      <Text style={styles.desc}>{t('dictionary.emptyDesc')}</Text>

      {recentSearches.length > 0 && (
        <View style={styles.quickSection}>
          <Text style={styles.quickLabel}>{t('dictionary.recentTitle')}</Text>
          <View style={styles.wordsGrid}>
            {recentSearches.map((word) => (
              <Pressable
                key={word}
                style={styles.wordPill}
                onPress={() => onSelectWord(word)}
                accessibilityRole="button"
              >
                <Text style={styles.wordText}>✨ {word}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};
