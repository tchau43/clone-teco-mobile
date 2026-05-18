// Polyfills ensure consistent Intl behavior on native environments.
import '@formatjs/intl-locale/polyfill-force';
import '@formatjs/intl-pluralrules/polyfill-force';
import '@formatjs/intl-numberformat/polyfill-force';
import '@formatjs/intl-pluralrules/locale-data/en';
import '@formatjs/intl-numberformat/locale-data/en';

import { i18n } from '@lingui/core';
import { useEffect } from 'react';

import { sanitizeAppLanguageSetting } from '@/locale/helpers';
import { AppLanguage, DEFAULT_APP_LANGUAGE } from '@/locale/languages';
import { messages as enMessages } from '@/locale/locales/en/messages';
import { messages as vieMessages } from '@/locale/locales/vie/messages';

const catalogs: Record<AppLanguage, typeof enMessages> = {
  [AppLanguage.en]: enMessages,
  [AppLanguage.vie]: vieMessages,
};

export const DEFAULT_LOCALE = DEFAULT_APP_LANGUAGE;

export type AppLocale = AppLanguage;

function getMessages(locale: AppLanguage) {
  return catalogs[locale] ?? catalogs[DEFAULT_APP_LANGUAGE];
}

function resolveLocale(locale: string | AppLanguage): AppLanguage {
  return sanitizeAppLanguageSetting(locale);
}

export function activateLocale(locale: AppLocale = DEFAULT_LOCALE) {
  const resolvedLocale = resolveLocale(locale);
  const messages = getMessages(resolvedLocale);
  i18n.loadAndActivate({ locale: resolvedLocale, messages });
  return resolvedLocale;
}

export async function dynamicActivate(locale: AppLocale = DEFAULT_LOCALE) {
  return activateLocale(locale);
}

export function useActivateLocale(locale: AppLocale = DEFAULT_LOCALE) {
  useEffect(() => {
    activateLocale(locale);
  }, [locale]);
}

export function useLocaleLanguage(locale?: AppLocale) {
  useActivateLocale(locale ?? DEFAULT_LOCALE);
}
