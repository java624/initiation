import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { QueryClientProvider } from '@tanstack/react-query';
import {
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
  Manrope_800ExtraBold,
} from '@expo-google-fonts/manrope';
import { ThemeProvider, useTheme } from '@/theme';
import { useAppIntro, useAuth, SplashScreenView } from '@/features/auth';
import { queryClient } from '@/shared/lib/queryClient';
import '@/shared/lib/i18n';

SplashScreen.preventAutoHideAsync();

function RootContent() {
  const { isDark, colors } = useTheme();
  const { isAuthenticated } = useAuth();
  const { isIntroVisible, canFinishIntro, shortenIntro, handleIntroFinished } = useAppIntro();

  if (isIntroVisible) {
    return (
      <>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <SplashScreenView
          canFinish={canFinishIntro}
          shorten={shortenIntro}
          onFinished={handleIntroFinished}
        />
      </>
    );
  }

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Protected guard={isAuthenticated}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="deck/[id]" />
          <Stack.Screen name="deck-form" options={{ presentation: 'modal' }} />
          <Stack.Screen name="card-form" options={{ presentation: 'modal' }} />
          <Stack.Screen name="study-session" />
          <Stack.Screen name="focus" />
          <Stack.Screen name="stats" />
          <Stack.Screen name="dictionary" />
        </Stack.Protected>
        <Stack.Protected guard={!isAuthenticated}>
          <Stack.Screen name="login" />
        </Stack.Protected>
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
    Manrope_800ExtraBold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <RootContent />
      </QueryClientProvider>
    </ThemeProvider>
  );
}
