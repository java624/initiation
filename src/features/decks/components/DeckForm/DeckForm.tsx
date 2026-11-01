import React from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react-native';
import { FloatingInput } from '@/shared/ui/FloatingInput';
import { Screen } from '@/shared/ui/Screen';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { DeckAppearancePicker } from '../DeckAppearancePicker';
import { useDeckForm } from './useDeckForm';
import { useStyles } from './DeckForm.styles';
import { DeckFormProps } from './DeckForm.types';

export const DeckForm = ({ deckId }: DeckFormProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const form = useDeckForm(deckId);

  return (
    <Screen scrollable>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {form.isEdit ? t('deck.formEditTitle') : t('deck.formCreateTitle')}
          </Text>
          <Pressable
            style={styles.closeButton}
            onPress={form.handleClose}
            accessibilityRole="button"
            accessibilityLabel={t('deck.close')}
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
          <Controller
            control={form.control}
            name="name"
            render={({ field, fieldState }) => (
              <FloatingInput
                label={t('deck.nameLabel')}
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error?.message ? t(fieldState.error.message) : null}
              />
            )}
          />
          <Controller
            control={form.control}
            name="description"
            render={({ field, fieldState }) => (
              <FloatingInput
                label={t('deck.descriptionLabel')}
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error?.message ? t(fieldState.error.message) : null}
              />
            )}
          />
        </View>

        <DeckAppearancePicker
          color={form.color}
          icon={form.icon}
          onColorChange={form.setColor}
          onIconChange={form.setIcon}
        />

        <Pressable
          style={[styles.submit, form.isSubmitting && styles.submitDisabled]}
          onPress={() => {
            void form.onSubmit();
          }}
          disabled={form.isSubmitting}
          accessibilityRole="button"
          accessibilityLabel={form.isEdit ? t('deck.saveEdit') : t('deck.saveCreate')}
        >
          {form.isSubmitting ? (
            <ActivityIndicator color={colors.onAccent} size="small" />
          ) : (
            <Text style={styles.submitText}>
              {form.isEdit ? t('deck.saveEdit') : t('deck.saveCreate')}
            </Text>
          )}
        </Pressable>
      </View>
    </Screen>
  );
};
