export interface Language {
  code3: string;
  code2: string;
  name: string;
}

export enum AppLanguage {
  en = 'en',
  vie = 'vie',
}

interface AppLanguageConfig {
  code2: AppLanguage;
  code3: string;
  name: string;
  nativeName: string;
  countryCode: string;
}

export const APP_LANGUAGES: AppLanguageConfig[] = [
  {
    code2: AppLanguage.en,
    code3: 'eng',
    name: 'English',
    nativeName: 'English',
    countryCode: 'US',
  },
  {
    code2: AppLanguage.vie,
    code3: 'vie',
    name: 'Vietnamese',
    nativeName: 'Tiếng Việt',
    countryCode: 'VN',
  },
];

export const LANGUAGES: Language[] = [
  { code3: 'eng', code2: 'en', name: 'English' },
  { code3: 'vie', code2: 'vi', name: 'Vietnamese' },
];

export const LANGUAGES_MAP_CODE2 = Object.fromEntries(
  LANGUAGES.map(lang => [lang.code2, lang])
);

export const LANGUAGES_MAP_CODE3 = Object.fromEntries(
  LANGUAGES.map(lang => [lang.code3, lang])
);

export const SUPPORTED_APP_LANGUAGES = new Set<AppLanguage>(
  Object.values(AppLanguage)
);

export const DEFAULT_APP_LANGUAGE = AppLanguage.en;
