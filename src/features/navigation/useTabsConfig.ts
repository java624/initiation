import { useTheme } from '@/theme';
import { useAuth } from '@/features/auth';
import { useStyles } from './useTabsConfig.styles';

export const useTabsConfig = () => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { user } = useAuth();

  const isStudent = (user?.role ?? 'student') === 'student';

  return {
    screenOptions: {
      headerShown: false,
      tabBarActiveTintColor: colors.accent,
      tabBarInactiveTintColor: colors.textTertiary,
      tabBarStyle: styles.tabBar,
      tabBarLabelStyle: styles.tabLabel,
      sceneContainerStyle: styles.sceneContainer,
    },
    // Вкладки учня приховані для вчителя й адміна
    studentOnlyHref: isStudent ? undefined : null,
  };
};
