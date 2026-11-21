import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/features/auth';
import { profileApi } from '../services/profile.api';
import { StudentProfileDetails, UpdateProfileInput } from '../types';

export const useStudentProfile = () => {
  const { user } = useAuth();
  const userId = user?.id;

  const [profile, setProfile] = useState<StudentProfileDetails | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(userId));
  const [isUpdating, setIsUpdating] = useState(false);
  const [isUnlinking, setIsUnlinking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    if (!userId) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await profileApi.getStudentProfile(userId);
      setProfile(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Не вдалося завантажити профіль';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    let isMounted = true;

    const run = async () => {
      if (!userId) return;
      try {
        const data = await profileApi.getStudentProfile(userId);
        if (isMounted) {
          setProfile(data);
          setIsLoading(false);
        }
      } catch (err: unknown) {
        if (isMounted) {
          const message = err instanceof Error ? err.message : 'Не вдалося завантажити профіль';
          setError(message);
          setIsLoading(false);
        }
      }
    };

    run();

    return () => {
      isMounted = false;
    };
  }, [userId]);

  const updateProfile = useCallback(
    async (input: UpdateProfileInput): Promise<boolean> => {
      if (!userId) return false;
      setIsUpdating(true);
      setError(null);
      try {
        await profileApi.updateStudentProfile(userId, input);
        await fetchProfile();
        return true;
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Не вдалося оновити профіль';
        setError(message);
        return false;
      } finally {
        setIsUpdating(false);
      }
    },
    [userId, fetchProfile],
  );

  const unlinkTelegram = useCallback(async (): Promise<boolean> => {
    if (!userId) return false;
    setIsUnlinking(true);
    setError(null);
    try {
      await profileApi.unlinkTelegram(userId);
      await fetchProfile();
      return true;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Не вдалося від'язати Telegram";
      setError(message);
      return false;
    } finally {
      setIsUnlinking(false);
    }
  }, [userId, fetchProfile]);

  return {
    profile,
    isLoading,
    isUpdating,
    isUnlinking,
    error,
    refetch: fetchProfile,
    updateProfile,
    unlinkTelegram,
  };
};
