import React, { useState } from 'react';
import { ActivityIndicator, Pressable, TextInput, View } from 'react-native';
import { Search, X } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { WordLookupSearchBarProps } from './WordLookupSearchBar.types';
import { useStyles } from './WordLookupSearchBar.styles';

export const WordLookupSearchBar = ({
  value,
  onChangeText,
  onSearch,
  onClear,
  isLoading,
  suggestions,
}: WordLookupSearchBarProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      {/* Пошуковий рядок */}
      <View style={[styles.searchBox, isFocused && styles.searchBoxFocused]}>
        <Search size={18} color={isFocused ? colors.accent : colors.textTertiary} />
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={t('dictionary.searchPlaceholder')}
          placeholderTextColor={colors.textTertiary}
          returnKeyType="search"
          onSubmitEditing={() => onSearch()}
          autoCapitalize="none"
          autoCorrect={false}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />

        {value.length > 0 && !isLoading && (
          <Pressable onPress={onClear} style={styles.clearBtn} accessibilityRole="button">
            <X size={16} color={colors.textTertiary} />
          </Pressable>
        )}

        <Pressable
          style={styles.searchBtn}
          onPress={() => onSearch()}
          disabled={isLoading || !value.trim()}
          accessibilityRole="button"
        >
          {isLoading ? (
            <ActivityIndicator size="small" color={colors.onAccent} />
          ) : (
            <Text style={styles.searchBtnText}>{t('dictionary.searchBtn')}</Text>
          )}
        </Pressable>
      </View>

      {/* Швидкі чіпи-підказки */}
      {suggestions.length > 0 && (
        <View style={styles.chipsRow}>
          <Text style={styles.chipLabel}>{t('dictionary.recentTitle')}:</Text>
          {suggestions.slice(0, 5).map((word) => (
            <Pressable
              key={word}
              style={styles.chip}
              onPress={() => onSearch(word)}
              accessibilityRole="button"
            >
              <Text style={styles.chipText}>{word}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
};
