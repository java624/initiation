import React from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useTranslation } from 'react-i18next';
import { Layers, Plus } from 'lucide-react-native';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { CardItem } from '../CardItem';
import { useCardsList } from './useCardsList';
import { useStyles } from './CardsList.styles';
import { CardsListProps } from './CardsList.types';

export const CardsList = ({ deckId, header }: CardsListProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const list = useCardsList(deckId);

  const listHeader = (
    <View>
      {header}
      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>{t('card.listTitle', { count: list.cards.length })}</Text>
        <Pressable
          style={styles.addButton}
          onPress={list.handleAdd}
          accessibilityRole="button"
          accessibilityLabel={t('card.add')}
        >
          <Plus size={18} color={colors.onAccent} />
          <Text style={styles.addText}>{t('card.add')}</Text>
        </Pressable>
      </View>
    </View>
  );

  let listEmpty: React.ReactElement;
  if (list.isLoading) {
    listEmpty = <ActivityIndicator style={styles.loader} color={colors.accent} size="large" />;
  } else if (list.errorMessage) {
    listEmpty = (
      <View style={styles.emptyCard}>
        <View style={styles.iconCircle}>
          <Layers size={28} color={colors.danger} />
        </View>
        <Text style={styles.emptyTitle}>{t('card.errorTitle')}</Text>
        <Text style={styles.emptyDesc}>{list.errorMessage}</Text>
        <Pressable
          style={styles.retryButton}
          onPress={list.handleRefresh}
          accessibilityRole="button"
        >
          <Text style={styles.retryText}>{t('common.retry')}</Text>
        </Pressable>
      </View>
    );
  } else {
    listEmpty = (
      <View style={styles.emptyCard}>
        <View style={styles.iconCircle}>
          <Layers size={28} color={colors.accent} />
        </View>
        <Text style={styles.emptyTitle}>{t('card.emptyTitle')}</Text>
        <Text style={styles.emptyDesc}>{t('card.emptyDesc')}</Text>
      </View>
    );
  }

  return (
    <FlashList
      data={list.cards}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <CardItem card={item} onPress={list.handleEdit} onDelete={list.handleDelete} />
      )}
      ListHeaderComponent={listHeader}
      ListEmptyComponent={listEmpty}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
      refreshing={list.isRefreshing}
      onRefresh={list.handleRefresh}
    />
  );
};
