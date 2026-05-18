export type NotificationType =
  | 'market_movement'
  | 'price_alert'
  | 'favourites_update'
  | 'portfolio'
  | 'market_news'
  | 'system_security'
  | 'favorites'
  | 'system'
  | 'news';

export type Notification = {
  id: string;
  type: NotificationType;
  metadata?: Record<string, any> | null;
  title: string;
  body: string;
  createdAt: string;
  updatedAt?: string;
  userId?: string;
  symbol?: string | null;
  uri?: string;
  isRead: boolean;
};

export type NotificationsResponse = {
  notifications: Notification[];
  hasMore: boolean;
  unreadCount: number;
};

export type NotificationsParams = {
  read?: boolean;
  cursor?: string;
  limit?: number;
  search?: string;
};

export type UnreadCountResponse = {
  count: number;
};

export type NotificationStore = {
  notifications: Notification[];
  unreadCount: number;
  updatedAt: number;

  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
  updateUpdatedAt: () => void;
  setUnreadCount: (count: number) => void;
};
