import React, { useState } from 'react';
import { TextInput, View } from 'react-native';
import { Calendar, CheckCircle2, Edit3, IdCard, Save, User } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { Button } from '@/shared/ui/Button';
import { Text } from '@/shared/ui/Text';
import { formatDateToDisplay, parseDisplayDateToIso } from '@/shared/utils';
import { useTheme } from '@/theme';
import { ProfileEditFormProps } from './ProfileEditForm.types';
import { useStyles } from './ProfileEditForm.styles';

export const ProfileEditForm = ({ profile, onSubmit, isUpdating }: ProfileEditFormProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();

  const [firstName, setFirstName] = useState(profile.firstName || '');
  const [lastName, setLastName] = useState(profile.lastName || '');
  const [birthDate, setBirthDate] = useState(
    profile.birthDate ? formatDateToDisplay(profile.birthDate) : '',
  );
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = async () => {
    const isoDate = parseDisplayDateToIso(birthDate);
    const success = await onSubmit({
      firstName,
      lastName,
      birthDate: isoDate,
    });

    if (success) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3500);
    }
  };

  return (
    <View style={styles.container}>
      {/* Заголовок блоку */}
      <View style={styles.headerRow}>
        <View style={styles.iconBox}>
          <Edit3 size={16} color={colors.accent} />
        </View>
        <Text style={styles.headerTitle}>{t('profile.editTitle')}</Text>
      </View>

      <View style={styles.form}>
        {/* Рядок з двома колонками: Ім'я та Прізвище */}
        <View style={styles.rowInputs}>
          <View style={styles.colHalf}>
            <Text style={styles.fieldLabel}>{t('profile.firstNameLabel')}</Text>
            <View
              style={[
                styles.inputWrapper,
                focusedField === 'firstName' && styles.inputWrapperFocused,
              ]}
            >
              <User
                size={15}
                color={focusedField === 'firstName' ? colors.accent : colors.textTertiary}
              />
              <TextInput
                style={styles.textInput}
                value={firstName}
                onChangeText={setFirstName}
                placeholder={t('profile.firstNamePlaceholder')}
                placeholderTextColor={colors.textTertiary}
                onFocus={() => setFocusedField('firstName')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          <View style={styles.colHalf}>
            <Text style={styles.fieldLabel}>{t('profile.lastNameLabel')}</Text>
            <View
              style={[
                styles.inputWrapper,
                focusedField === 'lastName' && styles.inputWrapperFocused,
              ]}
            >
              <IdCard
                size={15}
                color={focusedField === 'lastName' ? colors.accent : colors.textTertiary}
              />
              <TextInput
                style={styles.textInput}
                value={lastName}
                onChangeText={setLastName}
                placeholder={t('profile.lastNamePlaceholder')}
                placeholderTextColor={colors.textTertiary}
                onFocus={() => setFocusedField('lastName')}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>
        </View>

        {/* Поле на всю ширину: Дата народження */}
        <View style={styles.colFull}>
          <Text style={styles.fieldLabel}>{t('profile.birthDateLabel')}</Text>
          <View
            style={[
              styles.inputWrapper,
              focusedField === 'birthDate' && styles.inputWrapperFocused,
            ]}
          >
            <Calendar
              size={15}
              color={focusedField === 'birthDate' ? colors.accent : colors.textTertiary}
            />
            <TextInput
              style={styles.textInput}
              value={birthDate}
              onChangeText={setBirthDate}
              placeholder={t('profile.birthDatePlaceholder')}
              placeholderTextColor={colors.textTertiary}
              keyboardType="numbers-and-punctuation"
              onFocus={() => setFocusedField('birthDate')}
              onBlur={() => setFocusedField(null)}
            />
          </View>
        </View>

        {/* Банер успішного збереження */}
        {showSuccess && (
          <View style={styles.successBanner}>
            <CheckCircle2 size={14} color={colors.success} />
            <Text style={styles.successMessage}>{t('profile.savedSuccess')}</Text>
          </View>
        )}

        {/* Кнопка збереження */}
        <View style={styles.saveButtonWrapper}>
          <Button
            label={t('profile.saveChanges')}
            onPress={handleSave}
            loading={isUpdating}
            disabled={isUpdating || !firstName.trim()}
            variant="primary"
            size="md"
            fullWidth
            leftIcon={<Save size={16} color={colors.onAccent} />}
          />
        </View>
      </View>
    </View>
  );
};
