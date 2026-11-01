import React from 'react';
import { Pressable, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/theme';
import { Text } from '@/shared/ui/Text';
import { useStyles } from './SplashScreenView.styles';
import { SplashScreenViewProps } from './SplashScreenView.types';
import { useSplashScreen } from './useSplashScreen';

const logoSource = require('@/../assets/images/novaflow-logo.png');

export const SplashScreenView = ({
  canFinish,
  shorten = false,
  onFinished,
}: SplashScreenViewProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const animation = useSplashScreen({ canFinish, shorten, onFinished });

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.pressable}
        onPress={animation.handleSkip}
        accessibilityRole="image"
        accessibilityLabel={t('auth.introA11y')}
        accessibilityHint={t('auth.skipIntroA11y')}
      >
        <Animated.View style={[styles.content, animation.contentStyle]}>
          <LinearGradient
            colors={[colors.accentSubtle, colors.background]}
            style={styles.glow}
            pointerEvents="none"
          />
          <Animated.View
            pointerEvents="none"
            style={[styles.orb, styles.orbPrimary, animation.orbPrimaryStyle]}
          />
          <Animated.View
            pointerEvents="none"
            style={[styles.orb, styles.orbSecondary, animation.orbSecondaryStyle]}
          />

          <View style={styles.markStage}>
            <Animated.View style={[styles.ring, animation.ringStyle]} />
            <Animated.View style={[styles.glowBlob, animation.glowStyle]} />
            <Animated.View style={[styles.mark, animation.logoStyle]}>
              <Image source={logoSource} style={styles.logo} contentFit="contain" />
            </Animated.View>
          </View>

          <View style={styles.copy}>
            <Animated.View style={animation.wordmarkStyle}>
              <Text variant="h1" color="primary" style={styles.brandName}>
                {t('auth.brandName')}
              </Text>
            </Animated.View>
            <Animated.View style={animation.taglineStyle}>
              <Text variant="subtitle" color="secondary" style={styles.tagline}>
                {t('auth.tagline')}
              </Text>
            </Animated.View>
          </View>

          <View style={styles.progressTrack}>
            <Animated.View style={[styles.progressFill, animation.progressStyle]} />
          </View>
        </Animated.View>
      </Pressable>
    </View>
  );
};
