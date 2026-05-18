import { brandColors, colorVariants } from '@/theme/colors';

import type { NotificationType } from '../types';

type NotificationConfig = {
  icon: string;
  iconFamily: 'Feather' | 'MaterialCommunityIcons';
  color: string;
  backgroundColor: string;
};

export function getNotificationConfig(
  type: NotificationType
): NotificationConfig {
  const configs: Record<NotificationType, NotificationConfig> = {
    market_movement: {
      icon: 'trending-up',
      iconFamily: 'Feather',
      color: brandColors.green,
      backgroundColor: colorVariants.greenTransparent[10],
    },
    price_alert: {
      icon: 'bell',
      iconFamily: 'Feather',
      color: '#F59E0B',
      backgroundColor: '#FFFBEB',
    },
    favourites_update: {
      icon: 'heart',
      iconFamily: 'Feather',
      color: brandColors.red,
      backgroundColor: colorVariants.redTransparent[10],
    },
    market_news: {
      icon: 'bar-chart-2',
      iconFamily: 'Feather',
      color: '#F59E0B',
      backgroundColor: '#FFFBEB',
    },
    system_security: {
      icon: 'shield',
      iconFamily: 'Feather',
      color: '#8B5CF6',
      backgroundColor: '#F5F3FF',
    },
    portfolio: {
      icon: 'briefcase',
      iconFamily: 'Feather',
      color: '#3B82F6',
      backgroundColor: '#EFF6FF',
    },
    // legacy types
    favorites: {
      icon: 'heart',
      iconFamily: 'Feather',
      color: brandColors.red,
      backgroundColor: colorVariants.redTransparent[10],
    },
    system: {
      icon: 'shield',
      iconFamily: 'Feather',
      color: '#8B5CF6',
      backgroundColor: '#F5F3FF',
    },
    news: {
      icon: 'bar-chart-2',
      iconFamily: 'Feather',
      color: '#F59E0B',
      backgroundColor: '#FFFBEB',
    },
  };

  return configs[type];
}
