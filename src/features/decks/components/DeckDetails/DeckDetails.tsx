import React from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Pencil } from 'lucide-react-native';
import { CardsList } from '@/features/cards';
import { Screen } from '@/shared/ui/Screen';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { DeckIcon } from '../DeckIcon';
import { useDeckDetails } from './useDeckDetails';
import { useStyles } from './DeckDetails.styles';
import { DeckDetailsProps } from './DeckDetails.types';

export const DeckDetails = ({ deckId }: DeckDetailsProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { deck, isLoading, handleBack, handleEdit } = useDeckDetails(deckId);

  if (isLoading) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator color={colors.accent} size="large" />
        </View>
      </Screen>
    );
  }

  if (!deck) {
    return (
      <Screen>
        <View style={styles.center}>
          <Text style={styles.notFoundText}>{t('deckDetails.notFound')}</Text>
          <Pressable
            style={styles.iconButton}
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel={t('deckDetails.back')}
          >
            <ArrowLeft size={20} color={colors.textPrimary} />
          </Pressable>
        </View>
      </Screen>
    );
  }

  const header = (
    <View style={styles.summary}>
      <View style={styles.topRow}>
        <Pressable
          style={styles.iconButton}
          onPress={handleBack}
          accessibilityRole="button"
          accessibilityLabel={t('deckDetails.back')}
        >
          <ArrowLeft size={20} color={colors.textPrimary} />
        </Pressable>
        <Pressable
          style={styles.iconButton}
          onPress={handleEdit}
          accessibilityRole="button"
          accessibilityLabel={t('deckDetails.edit')}
        >
          <Pencil size={18} color={colors.textPrimary} />
        </Pressable>
      </View>
      <View style={styles.hero}>
        <DeckIcon icon={deck.icon} color={deck.color} />
        <Text style={styles.name}>{deck.name}</Text>
        {deck.description ? <Text style={styles.description}>{deck.description}</Text> : null}
      </View>
      <View style={styles.statsRow}>
        <View style={styles.statTile}>
          <Text style={styles.statValue}>{deck.cardsCount}</Text>
          <Text style={styles.statLabel}>{t('deckDetails.statCards')}</Text>
        </View>
        <View style={styles.statTile}>
          <Text style={styles.statValue}>{deck.dueCount}</Text>
          <Text style={styles.statLabel}>{t('deckDetails.statDue')}</Text>
        </View>
      </View>
      <Pressable
        style={styles.studyButton}
        disabled
        accessibilityRole="button"
        accessibilityLabel={t('deckDetails.studySoon')}
      >
        <Text style={styles.studyText}>{t('deckDetails.study')}</Text>
        <Text style={styles.studyHint}>{t('deckDetails.studySoon')}</Text>
      </Pressable>
    </View>
  );

  return (
    <Screen>
      <View style={styles.root}>
        <LinearGradient
          colors={[colors.accentSubtle, colors.background]}
          style={styles.glow}
          pointerEvents="none"
        />
        <CardsList deckId={deck.id} header={header} />
      </View>
    </Screen>
  );
};
