import { type I18n } from '@lingui/core';
import { msg } from '@lingui/core/macro';
import dayjs from 'dayjs';
import calendar from 'dayjs/plugin/calendar';
import relativeTime from 'dayjs/plugin/relativeTime';


dayjs.extend(relativeTime);
dayjs.extend(calendar);

export function formatNotificationTime(timestamp: string, i18n: I18n): string {
  const now = dayjs();
  const date = dayjs(timestamp);
  const diffInDays = now.diff(date, 'day');

  if (diffInDays === 0) {
    return date.format('h:mm A');
  } else if (diffInDays === 1) {
    return i18n._(msg`Yesterday`);
  } else if (diffInDays < 7) {
    return date.format('dddd');
  } else {
    return date.format('DD.MM');
  }
}

export function getRelativeTime(timestamp: string): string {
  return dayjs(timestamp).fromNow();
}
