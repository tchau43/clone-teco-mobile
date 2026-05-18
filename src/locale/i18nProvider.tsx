import { i18n } from '@lingui/core';
import { I18nProvider as LinguiProvider } from '@lingui/react';
import React from 'react';

import {
  DEFAULT_LOCALE,
  activateLocale,
  useActivateLocale,
} from '@/locale/i18n';

type Props = {
  locale?: Parameters<typeof useActivateLocale>[0];
  children: React.ReactNode;
};

export function I18nProvider({ children, locale = DEFAULT_LOCALE }: Props) {
  if (locale && i18n.locale !== locale) {
    activateLocale(locale);
  }

  useActivateLocale(locale);

  return <LinguiProvider i18n={i18n}>{children}</LinguiProvider>;
}
