import { useCallback, useEffect, useState } from 'react';
import { useAuth } from './useAuth';

export const useAppIntro = () => {
  const { isInitialized, isAuthenticated, restoreSession } = useAuth();
  const [isIntroVisible, setIsIntroVisible] = useState(true);

  useEffect(() => {
    void restoreSession();
  }, [restoreSession]);

  const handleIntroFinished = useCallback(() => {
    setIsIntroVisible(false);
  }, []);

  return {
    isIntroVisible,
    canFinishIntro: isInitialized,
    shortenIntro: isAuthenticated,
    handleIntroFinished,
  };
};
