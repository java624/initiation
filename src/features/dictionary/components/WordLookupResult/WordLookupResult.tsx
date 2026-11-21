import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Check, Plus } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Button } from '@/shared/ui/Button';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { WordLookupResultProps } from './WordLookupResult.types';
import { useStyles } from './WordLookupResult.styles';

export const WordLookupResult = ({
  entry,
  decks,
  onAddToDeck,
  isAdding,
  addedDeckId,
  onSelectSynonym,
}: WordLookupResultProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();

  const [selectedDeckId, setSelectedDeckId] = useState<string>(decks.length > 0 ? decks[0].id : '');

  const activeDeckId = selectedDeckId || (decks[0]?.id ?? '');
  const activeDeck = decks.find((d) => d.id === activeDeckId);

  const handleAdd = () => {
    if (!activeDeckId) return;
    onAddToDeck(activeDeckId);
  };

  return (
    <View style={styles.container}>
      {/* 1. Головна картка слова з можливістю додати в колоду */}
      <View style={styles.wordCard}>
        <View style={styles.wordHeaderRow}>
          <View style={styles.wordCol}>
            <Text style={styles.wordTitle}>{entry.word}</Text>
            {entry.phonetic && (
              <View style={styles.phoneticPill}>
                <Text style={styles.phoneticText}>{entry.phonetic}</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.divider} />

        {/* Секція швидкого додавання в колоду в один тап */}
        <View style={styles.addSection}>
          <Text style={styles.addSectionLabel}>{t('dictionary.selectDeck')}</Text>

          {decks.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.decksScroll}
            >
              {decks.map((deck) => {
                const isSelected = deck.id === activeDeckId;
                return (
                  <Pressable
                    key={deck.id}
                    style={[styles.deckPill, isSelected && styles.deckPillActive]}
                    onPress={() => setSelectedDeckId(deck.id)}
                    accessibilityRole="button"
                  >
                    <View
                      style={[
                        styles.deckDot,
                        { backgroundColor: isSelected ? colors.accent : colors.textTertiary },
                      ]}
                    />
                    <Text
                      style={[styles.deckPillText, isSelected && styles.deckPillTextActive]}
                      numberOfLines={1}
                    >
                      {deck.name}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          ) : (
            <Text style={styles.exampleText}>{t('dictionary.noDecks')}</Text>
          )}

          {/* Кнопка або статус додавання */}
          <View style={styles.addButtonRow}>
            {addedDeckId === activeDeckId ? (
              <View style={styles.addedBadge}>
                <Check size={16} color={colors.success} />
                <Text style={styles.addedBadgeText}>
                  {t('dictionary.addedSuccess')} ({activeDeck?.name})
                </Text>
              </View>
            ) : (
              <Button
                label={t('dictionary.addToDeck')}
                variant="primary"
                size="md"
                fullWidth
                loading={isAdding}
                disabled={isAdding || decks.length === 0}
                onPress={handleAdd}
                leftIcon={<Plus size={16} color={colors.onAccent} />}
              />
            )}
          </View>
        </View>
      </View>

      {/* 2. Картки значень за частинами мови */}
      {entry.meanings.map((meaning, mIdx) => (
        <View key={`meaning-${mIdx}`} style={styles.meaningCard}>
          <View style={styles.posRow}>
            <View style={styles.posBadge}>
              <Text style={styles.posBadgeText}>{meaning.partOfSpeech}</Text>
            </View>
          </View>

          <View style={styles.definitionsList}>
            {meaning.definitions.map((def, dIdx) => (
              <View key={`def-${dIdx}`} style={styles.defItem}>
                <Text style={styles.defNumber}>{dIdx + 1}.</Text>
                <View style={styles.defContent}>
                  <Text style={styles.defText}>{def.definition}</Text>

                  {def.example && (
                    <View style={styles.exampleBox}>
                      <Text style={styles.exampleText}>&ldquo;{def.example}&rdquo;</Text>
                    </View>
                  )}

                  {def.synonyms && def.synonyms.length > 0 && (
                    <View style={styles.synonymsRow}>
                      <Text style={styles.synonymLabel}>{t('dictionary.synonyms')}:</Text>
                      {def.synonyms.slice(0, 4).map((syn) => (
                        <Pressable
                          key={syn}
                          style={styles.synonymPill}
                          onPress={() => onSelectSynonym(syn)}
                        >
                          <Text style={styles.synonymText}>{syn}</Text>
                        </Pressable>
                      ))}
                    </View>
                  )}
                </View>
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
};
