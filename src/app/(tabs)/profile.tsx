import React from 'react';
import { router } from 'expo-router';
import { StudentProfileView } from '@/features/profile';

export default function ProfileTab() {
  const handleSignOut = () => {
    router.replace('/login');
  };

  return <StudentProfileView onSignOut={handleSignOut} />;
}
