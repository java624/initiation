import React from 'react';
import { router } from 'expo-router';
import { WordLookupView } from '@/features/dictionary';

export default function DictionaryRoute() {
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/decks');
    }
  };

  return <WordLookupView onBack={handleBack} />;
}
