import React from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react-native';
import { FloatingInput } from '@/shared/ui/FloatingInput';
import { Screen } from '@/shared/ui/Screen';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { useCardForm } from './useCardForm';
import { useStyles } from './CardForm.styles';
import { CardFormProps } from './CardForm.types';

const FIELDS = [
  { name: 'front', label: 'card.frontLabel' },
  { name: 'back', label: 'card.backLabel' },
  { name: 'example', label: 'card.exampleLabel' },
] as const;

export const CardForm = ({ deckId, cardId }: CardFormProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const form = useCardForm(deckId, cardId);

  return (
    <Screen scrollable>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {form.isEdit ? t('card.formEditTitle') : t('card.formCreateTitle')}
          </Text>
          <Pressable
            style={styles.closeButton}
            onPress={form.handleClose}
            accessibilityRole="button"
            accessibilityLabel={t('card.close')}
          >
            <X size={22} color={colors.textSecondary} />
          </Pressable>
        </View>

        {form.submitError ? (
          <View style={styles.errorBanner}>
            <Text style={styles.errorText}>{form.submitError}</Text>
          </View>
        ) : null}

        <View style={styles.fields}>
          {FIELDS.map(({ name, label }) => (
            <Controller
              key={name}
              control={form.control}
              name={name}
              render={({ field, fieldState }) => (
                <FloatingInput
                  label={t(label)}
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message ? t(fieldState.error.message) : null}
                />
              )}
            />
          ))}
        </View>

        <View style={styles.buttons}>
          <Pressable
            style={[styles.submit, form.isSubmitting && styles.submitDisabled]}
            onPress={() => {
              void form.onSubmit();
            }}
            disabled={form.isSubmitting}
            accessibilityRole="button"
            accessibilityLabel={form.isEdit ? t('card.saveEdit') : t('card.saveCreate')}
          >
            {form.isSubmitting ? (
              <ActivityIndicator color={colors.onAccent} size="small" />
            ) : (
              <Text style={styles.submitText}>
                {form.isEdit ? t('card.saveEdit') : t('card.saveCreate')}
              </Text>
            )}
          </Pressable>
          {form.isEdit ? null : (
            <Pressable
              style={styles.secondary}
              onPress={() => {
                void form.onSubmitAndNext();
              }}
              disabled={form.isSubmitting}
              accessibilityRole="button"
              accessibilityLabel={t('card.saveAndNext')}
            >
              <Text style={styles.secondaryText}>{t('card.saveAndNext')}</Text>
            </Pressable>
          )}
        </View>
      </View>
    </Screen>
  );
};
