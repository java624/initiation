import React from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { FlashList } from '@shopify/flash-list';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import { BookOpen, Layers, Plus, Search } from 'lucide-react-native';
import { FloatingInput } from '@/shared/ui/FloatingInput';
import { Screen } from '@/shared/ui/Screen';
import { SegmentedControl } from '@/shared/ui/SegmentedControl';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { DECK_SORT_LABELS, DECK_SORT_OPTIONS } from '../../constants';
import { DeckCard } from '../DeckCard';
import { useDecksView } from './useDecksView';
import { useStyles } from './DecksView.styles';

export const DecksView = () => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const view = useDecksView();

  const sortOptions = DECK_SORT_OPTIONS.map((value) => ({
    value,
    label: t(DECK_SORT_LABELS[value]),
  }));

  if (view.isLoading) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator color={colors.accent} size="large" />
        </View>
      </Screen>
    );
  }

  const emptyPrefix = view.query.trim() ? 'noResults' : 'empty';

  const listEmpty = view.errorMessage ? (
    <View style={styles.emptyCard}>
      <View style={styles.iconCircle}>
        <Layers size={28} color={colors.danger} />
      </View>
      <Text style={styles.emptyTitle}>{t('deck.errorTitle')}</Text>
      <Text style={styles.emptyDesc}>{view.errorMessage}</Text>
      <Pressable style={styles.retryButton} onPress={view.handleRefresh} accessibilityRole="button">
        <Text style={styles.retryText}>{t('common.retry')}</Text>
      </Pressable>
    </View>
  ) : (
    <View style={styles.emptyCard}>
      <View style={styles.iconCircle}>
        <Layers size={28} color={colors.accent} />
      </View>
      <Text style={styles.emptyTitle}>{t(`deck.${emptyPrefix}Title`)}</Text>
      <Text style={styles.emptyDesc}>{t(`deck.${emptyPrefix}Desc`)}</Text>
    </View>
  );

  return (
    <Screen>
      <GestureHandlerRootView style={styles.root}>
        <LinearGradient
          colors={[colors.accentSubtle, colors.background]}
          style={styles.glow}
          pointerEvents="none"
        />
        <View style={styles.header}>
          <View style={styles.headerTexts}>
            <Text style={styles.title}>{t('deck.title')}</Text>
            <Text style={styles.subtitle}>{t('deck.subtitle')}</Text>
          </View>
          <View style={styles.headerActions}>
            <Pressable
              style={styles.dictionaryButton}
              onPress={() => router.push('/dictionary' as any)}
              accessibilityRole="button"
              accessibilityLabel={t('dictionary.title')}
            >
              <BookOpen size={18} color={colors.accent} />
            </Pressable>
            <Pressable
              style={styles.createButton}
              onPress={view.handleCreate}
              accessibilityRole="button"
              accessibilityLabel={t('deck.create')}
            >
              <Plus size={18} color={colors.onAccent} />
              <Text style={styles.createText}>{t('deck.create')}</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.controls}>
          <FloatingInput
            label={t('deck.searchLabel')}
            value={view.query}
            onChangeText={view.setQuery}
            autoCapitalize="none"
            autoCorrect={false}
            leftIcon={<Search size={20} color={colors.textTertiary} />}
          />
          <SegmentedControl options={sortOptions} value={view.sort} onChange={view.setSort} />
        </View>

        <View style={styles.list}>
          <FlashList
            data={view.decks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <DeckCard deck={item} onPress={view.handleOpen} onDelete={view.handleDelete} />
            )}
            ListEmptyComponent={listEmpty}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            refreshing={view.isRefreshing}
            onRefresh={view.handleRefresh}
          />
        </View>
      </GestureHandlerRootView>
    </Screen>
  );
};
