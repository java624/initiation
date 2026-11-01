import type { ReactNode } from 'react';

export interface LuxuryTabItemProps {
  routeKey: string;
  name: string;
  title: string;
  focused: boolean;
  onPress: () => void;
  onLongPress: () => void;
  accessibilityLabel?: string;
  icon: ReactNode;
}
