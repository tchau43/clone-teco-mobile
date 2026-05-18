export interface DeviceLocale {
  languageCode: string;
  languageTag?: string;
}

const DEFAULT_DEVICE_LOCALE: DeviceLocale = {
  languageCode: 'en',
  languageTag: 'en',
};

export function getLocales(): DeviceLocale[] {
  return [DEFAULT_DEVICE_LOCALE];
}

export const deviceLocales = getLocales();

export const deviceLanguageCodes = [DEFAULT_DEVICE_LOCALE.languageCode];
