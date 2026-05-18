import notifee, { EventType, Notification, Event } from '@notifee/react-native';
import messaging, {
  FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';
import { router } from 'expo-router';
import { isEmpty } from 'lodash';
import { Platform, AppState, AppStateStatus } from 'react-native';

import { StorageKey } from '@/constants/storage';
import { useNotificationStore } from '@/features/notifications';
import { getUnreadNotificationCount } from '@/features/notifications/api/getUnreadNotificationCount';
import { markNotificationAsRead } from '@/features/notifications/api/markNotificationAsRead';
import { User } from '@/features/user/types';
import { getItem, setItem } from '@/utils/storage';

import APIManager from './APIManager';
import { useAuthStore } from '@/features/auth/store/authStore';
import { updateFCMToken } from '@/features/user/api/updateFCMToken';

const MAX_SYNC_FCM_TOKEN_ATTEMPTS = 3;
const DEFAULT_CHANNEL_ID = 'default';
const DEFAULT_NOTIFICATION_SOUND_NAME = 'default';
const LOCAL_CHANNEL_ID = 'local';
const LOCAL_NOTIFICATION_SOUND_NAME = 'default';

class NotificationManager {
  private _started: boolean;
  private _backgroundMessageHandlerInitialized: boolean;
  private _notifeeInitialized: boolean;
  private _fcmInitialized: boolean;
  private _notificationStore?: typeof useNotificationStore;
  private _authStore?: typeof useAuthStore;
  private _user?: User;
  private _fcmToken?: string;
  private _currentState?: AppStateStatus;
  private _unreadNotificationCount?: number;
  private _notifeeNotification?: Notification;
  private _tokenRefreshListener?: () => void;
  private _messageListener?: () => void;
  private _fcmNotificationOpenedAppListener?: () => void;
  private _notifeeForegroundServiceTaskResolve?: () => void;

  constructor() {
    this._started = false;
    this._backgroundMessageHandlerInitialized = false;
    this._notifeeInitialized = false;
    this._fcmInitialized = false;
  }

  initialize = () => {
    this._initializeBackgroundMessageHandler();
    this._initializeNotifee();
    AppState.addEventListener('change', this._handleAppStateChange);
  };

  start = () => {
    this._started = true;
    this._handleNotifeeNotification();
  };

  updateAuthStore = (store: typeof useAuthStore) => {
    if (!store || this._authStore === store) {
      return;
    }
    this._authStore = store;
    this._subscribeUser();
  };

  updateStore = (store: typeof useNotificationStore) => {
    if (!store || this._notificationStore === store) {
      return;
    }

    this._notificationStore = store;

    const device = store.getState();

    const count = device?.unreadCount || 0;
    this._updateUnreadNotificationCount(count, false);

    this.updateUnread();

    this._subscribeUser();
  };

  initializeFCM = async () => {
    if (!messaging || this._fcmInitialized) {
      return;
    }

    this._fcmInitialized = true;

    const authorizationStatus = await messaging().requestPermission();
    if (authorizationStatus !== messaging.AuthorizationStatus.AUTHORIZED)
      return;

    try {
      this._setupFCMRefreshTokenListener();
      this._setupFCMMessageListener();
      this._setupFCMNotificationOpenedAppListener();
      this._fetchInitialFCMNotification();
    } catch (error) {}

    try {
      const token = await messaging().getToken();
      console.log('FCM TOKEN', token);

      this._updateFCMToken(token);
    } catch (error) {
      console.log('FCM TOKEN ERROR', error);
    }
  };

  syncUnreadCount = () => this.updateUnread();

  markAsRead = (id: string) => this.read(id);

  updateUnread = async () => {
    if (APIManager.isAuthenticated()) {
      const result = await getUnreadNotificationCount();
      if (!APIManager.isSucceed(result)) {
        this._updateUnreadNotificationCount(0);
        return;
      }
      const { response } = result;
      const unread = response?.data?.count;
      this._updateUnreadNotificationCount(unread ? unread : 0);
    } else {
      this._updateUnreadNotificationCount(0, false);
    }
  };

  read = async (id: string) => {
    try {
      if (isEmpty(id)) return false;

      const result = await markNotificationAsRead(id);
      if (!APIManager.isSucceed(result)) {
        return false;
      }
      const { response } = result;
      const unread = response?.data?.count;

      this._updateUnreadNotificationCount(unread ? unread : 0);
      return true;
    } catch (error) {
      return false;
    }
  };

  _handleAppStateChange = (nextState: AppStateStatus) => {
    if (this._currentState === 'background' && nextState === 'active') {
      this.updateUnread();
    }
    this._currentState = nextState;
  };

  _updateUnreadNotificationCount = (
    count: number,
    shouldPersistToStore = true
  ) => {
    if (this._unreadNotificationCount !== count) {
      shouldPersistToStore = true;
    }
    this._unreadNotificationCount = count;
    notifee.setBadgeCount(count);

    if (shouldPersistToStore && this._notificationStore) {
      this._notificationStore.setState({
        unreadCount: count,
      });
    }
  };

  _handleFCMBackgroundMessage = async (
    message: FirebaseMessagingTypes.RemoteMessage
  ) => {
    if (isEmpty(message)) {
      return;
    }

    if (this._notificationStore) {
      this._notificationStore.setState({
        unreadCount: this._unreadNotificationCount,
      });
    }
    await this.updateUnread();
  };

  _initializeBackgroundMessageHandler = () => {
    if (this._backgroundMessageHandlerInitialized) {
      return;
    }
    this._backgroundMessageHandlerInitialized = true;
    messaging().setBackgroundMessageHandler(this._handleFCMBackgroundMessage);
  };

  _createNotificationChannels = async () => {
    if (Platform.OS !== 'android') {
      return;
    }

    notifee.createChannel({
      id: DEFAULT_CHANNEL_ID,
      name: 'Default Channel',
      description: 'Default channel for notification',
      sound: DEFAULT_NOTIFICATION_SOUND_NAME,
      vibration: true,
    });
    notifee.createChannel({
      id: LOCAL_CHANNEL_ID,
      name: 'Local Channel',
      description: 'Channel for local notification',
      sound: LOCAL_NOTIFICATION_SOUND_NAME,
      vibration: true,
    });
  };

  _clearLocalNotifications = () => {
    notifee.cancelAllNotifications();
  };

  _handleNotifeeNotification = async () => {
    if (!this._started || !this._notifeeNotification) {
      return;
    }
    this._handleNotificationOpened(this._notifeeNotification.data);
    this._notifeeNotification = undefined;
    this._notifeeForegroundServiceTaskResolve?.();
    this._notifeeForegroundServiceTaskResolve = undefined;
    this._clearLocalNotifications();
    await notifee.stopForegroundService();
  };

  _handleNotifeeForegroundServiceTask = (
    notification: Notification
  ): Promise<void> => {
    this._notifeeNotification = notification;
    return new Promise(resolve => {
      this._notifeeForegroundServiceTaskResolve = resolve;
    });
  };

  _handleNotifeeEvent = async (event: Event) => {
    if (
      event.type !== EventType.PRESS &&
      event.type !== EventType.ACTION_PRESS
    ) {
      return;
    }
    this._notifeeNotification = event.detail.notification;
    this._handleNotifeeNotification();
  };

  _initializeNotifee = () => {
    if (this._notifeeInitialized) {
      return;
    }
    this._notifeeInitialized = true;
    this._createNotificationChannels();
    this._clearLocalNotifications();
    notifee.registerForegroundService(this._handleNotifeeForegroundServiceTask);
    notifee.onForegroundEvent(this._handleNotifeeEvent);
    notifee.onBackgroundEvent(this._handleNotifeeEvent);
  };

  _setupFCMRefreshTokenListener = () => {
    this._tokenRefreshListener = messaging().onTokenRefresh(
      this._updateFCMToken
    );
  };

  _setupFCMMessageListener = () => {
    this._messageListener = messaging().onMessage(this._handleRemoteMessage);
  };

  _setupFCMNotificationOpenedAppListener = () => {
    this._fcmNotificationOpenedAppListener =
      messaging().onNotificationOpenedApp(this._handleRemoteMessageOpened);
  };

  _fetchInitialFCMNotification = async () => {
    try {
      const remoteMessage = await messaging().getInitialNotification();
      await this._handleRemoteMessageOpened(remoteMessage);
    } catch (error) {}
  };

  _syncFCMToken = async (attempts = 1) => {
    if (isEmpty(this._fcmToken) || attempts > MAX_SYNC_FCM_TOKEN_ATTEMPTS) {
      return;
    }
    const response = await updateFCMToken(this._fcmToken!);
    if (APIManager.isError(response)) {
      await this._syncFCMToken(attempts + 1);
      return;
    }
    await setItem(StorageKey.FCM_TOKEN, this._fcmToken!);
  };

  _updateFCMToken = async (token?: string) => {
    const currentToken = await getItem(StorageKey.FCM_TOKEN);
    if (currentToken === token) {
      return;
    }
    this._fcmToken = token;
    this._syncFCMToken();
  };

  _cleanFCM = () => {
    this._tokenRefreshListener?.();
    this._tokenRefreshListener = undefined;

    this._messageListener?.();
    this._messageListener = undefined;

    this._fcmNotificationOpenedAppListener?.();
    this._fcmNotificationOpenedAppListener = undefined;
  };

  _handleRemoteMessage = async (
    remoteMessage: FirebaseMessagingTypes.RemoteMessage | null,
    shouldShowLocalNotification = true
  ) => {
    if (!remoteMessage || isEmpty(remoteMessage)) {
      return;
    }

    const { data } = remoteMessage;
    const { notification } = remoteMessage;
    if (
      shouldShowLocalNotification &&
      notification &&
      !isEmpty(notification) &&
      !isEmpty(notification.title) &&
      !isEmpty(notification.body)
    ) {
      notifee.displayNotification({
        title: notification.title,
        body: notification.body,
        android: {
          color: '#227856',
          colorized: true,
          channelId: LOCAL_CHANNEL_ID,
          sound: LOCAL_NOTIFICATION_SOUND_NAME,
        },
        data,
      });
    }

    this._handleNotificationData(data);

    if (this._notificationStore) {
      this._notificationStore.setState({
        updatedAt: Date.now(),
      });
    }

    await this.updateUnread();
  };

  _handleRemoteMessageOpened = async (
    remoteMessage: FirebaseMessagingTypes.RemoteMessage | null
  ) => {
    this._handleRemoteMessage(remoteMessage, false);

    if (isEmpty(remoteMessage)) {
      return;
    }

    const data = remoteMessage?.data;
    this._handleNotificationOpened(data);
  };

  _handleNotificationOpened = async (data?: Record<string, any>) => {
    if (!data || isEmpty(data)) {
      return;
    }
    const { action } = data;

    const { id, uri } = data;
    this._openURL(uri);

    await this.read(id);
    await this.updateUnread();
    if (this._notificationStore) {
      this._notificationStore.getState().updateUpdatedAt();
    }
  };

  _handleNotificationData = (data?: { [key: string]: string | object }) => {
    if (!data || isEmpty(data)) {
      return;
    }

    const { action } = data;
  };

  _openURL = (url: string) => {
    if (isEmpty(url)) {
      return;
    }

    try {
      const { pathname, search } = new URL(url);

      router.push(`${pathname}${search}` as any);
    } catch {}
  };

  _handleStateChange = () => {
    const user = this._authStore?.getState().user || undefined;
    if (
      (isEmpty(this._user) && !isEmpty(user)) ||
      (!isEmpty(this._user) && isEmpty(user))
    ) {
      this._syncFCMToken();
      this.updateUnread();
    }

    this._user = user;
  };

  _subscribeUser = () => {
    if (!this._authStore) {
      return;
    }
    this._authStore.subscribe(this._handleStateChange.bind(this));
  };
}

export default new NotificationManager();
