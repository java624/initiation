import React from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AlertCircle } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Screen } from '@/shared/ui/Screen';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { useWordLookup } from '../../hooks/useWordLookup';
import { WordLookupEmpty } from '../WordLookupEmpty';
import { WordLookupHeader } from '../WordLookupHeader';
import { WordLookupResult } from '../WordLookupResult';
import { WordLookupSearchBar } from '../WordLookupSearchBar';
import { WordLookupViewProps } from './WordLookupView.types';
import { useStyles } from './WordLookupView.styles';

const enter = (index: number) => FadeInDown.delay(index * 60).duration(380);

export const WordLookupView = ({ onBack }: WordLookupViewProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const {
    query,
    setQuery,
    entry,
    isLoading,
    error,
    decks,
    isAdding,
    addedDeckId,
    recentSearches,
    search,
    addToDeck,
    clear,
  } = useWordLookup();

  return (
    <Screen scrollable>
      {/* Ембієнтне сяйво NovaFlow */}
      <LinearGradient
        colors={[colors.accentSubtle, colors.background]}
        style={styles.glow}
        pointerEvents="none"
      />

      <View style={styles.container}>
        {/* Шапка */}
        <Animated.View entering={enter(0)}>
          <WordLookupHeader onBack={onBack} />
        </Animated.View>

        {/* Рядок пошуку з чіпами */}
        <Animated.View entering={enter(1)}>
          <WordLookupSearchBar
            value={query}
            onChangeText={setQuery}
            onSearch={search}
            onClear={clear}
            isLoading={isLoading}
            suggestions={recentSearches}
          />
        </Animated.View>

        {/* Стан помилки */}
        {error && (
          <Animated.View entering={enter(2)} style={styles.errorCard}>
            <AlertCircle size={24} color={colors.danger} />
            <Text style={styles.errorTitle}>Помилка пошуку</Text>
            <Text style={styles.errorDesc}>{error}</Text>
          </Animated.View>
        )}

        {/* Результат пошуку */}
        {entry ? (
          <Animated.View entering={enter(2)}>
            <WordLookupResult
              entry={entry}
              decks={decks}
              onAddToDeck={addToDeck}
              isAdding={isAdding}
              addedDeckId={addedDeckId}
              onSelectSynonym={(syn) => search(syn)}
            />
          </Animated.View>
        ) : (
          !isLoading &&
          !error && (
            <Animated.View entering={enter(2)}>
              <WordLookupEmpty
                onSelectWord={(word) => search(word)}
                recentSearches={recentSearches}
              />
            </Animated.View>
          )
        )}
      </View>
    </Screen>
  );
};
