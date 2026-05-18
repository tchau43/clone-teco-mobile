/**
 * Mock notification data for development and testing
 */

import { type I18n } from '@lingui/core';
import { msg } from '@lingui/core/macro';

import type { Notification } from '@/features/notifications';

export const getMockNotifications = (
  i18n: I18n
): Omit<Notification, 'id'>[] => [
  {
    type: 'market_movement',
    title: i18n._(msg`Market movement`),
    body: 'NVDA is up +5.2% today',
    createdAt: new Date().toISOString(),
    uri: '/markets/NVDA',
    isRead: false,
  },
  {
    type: 'favorites',
    title: i18n._(msg`Favourites updates`),
    body: 'AMD reached your target price',
    createdAt: new Date(Date.now() - 3600000).toISOString(), // 1h ago
    isRead: false,
  },
  {
    type: 'news',
    title: i18n._(msg`Market news`),
    body: 'Breaking: Fed announces interest rate decision',
    createdAt: new Date(Date.now() - 7200000).toISOString(), // 2h ago
    isRead: false,
  },
  {
    type: 'portfolio',
    title: i18n._(msg`Portfolio`),
    body: 'Your dividend payment of $125.50 has been credited',
    createdAt: new Date(Date.now() - 10800000).toISOString(), // 3h ago
    isRead: false,
  },
  {
    type: 'system',
    title: i18n._(msg`System / Security`),
    body: 'Your account verification is complete',
    createdAt: new Date(Date.now() - 14400000).toISOString(), // 4h ago
    isRead: false,
  },
  {
    type: 'portfolio',
    title: i18n._(msg`Portfolio`),
    body: 'Your portfolio increased by 1.2%',
    createdAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
    isRead: true,
  },
  {
    type: 'system',
    title: i18n._(msg`System / Security`),
    body: 'New login detected',
    createdAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
    isRead: true,
  },
  {
    type: 'news',
    title: i18n._(msg`Market news`),
    body: 'AAPL announces new product launch',
    createdAt: new Date(Date.now() - 1814400000).toISOString(), // 21 days ago
    isRead: true,
  },
  {
    type: 'favorites',
    title: i18n._(msg`Favourites updates`),
    body: 'TSLA stock price hits a new high',
    createdAt: new Date(Date.now() - 1296000000).toISOString(), // 15 days ago
    isRead: true,
  },
  {
    type: 'portfolio',
    title: i18n._(msg`Portfolio`),
    body: 'Quarterly report shows long-term growth of 10%',
    createdAt: new Date(Date.now() - 1296000000).toISOString(), // 15 days ago
    isRead: true,
  },
  {
    type: 'system',
    title: i18n._(msg`System / Security`),
    body: 'Firewall updated successfully',
    createdAt: new Date(Date.now() - 950400000).toISOString(), // 11 days ago
    isRead: true,
  },
  {
    type: 'favorites',
    title: i18n._(msg`Favourites updates`),
    body: 'TSLA stock price hits a new high',
    createdAt: new Date(Date.now() - 950400000).toISOString(), // 11 days ago
    isRead: true,
  },
];
