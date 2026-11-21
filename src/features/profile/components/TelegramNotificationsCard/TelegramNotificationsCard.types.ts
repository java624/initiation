export interface TelegramNotificationsCardProps {
  isConnected: boolean;
  onUnlink: () => Promise<boolean>;
  isUnlinking: boolean;
}
