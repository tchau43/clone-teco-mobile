import {
  AppLanguage,
  Language,
  DEFAULT_APP_LANGUAGE,
  LANGUAGES_MAP_CODE2,
  LANGUAGES_MAP_CODE3,
  SUPPORTED_APP_LANGUAGES,
} from './languages';

const LANGUAGE_SEPARATOR = ',';

function normalizeAppLanguageCandidate(
  candidate: string
): AppLanguage | undefined {
  const fixed = fixLegacyLanguageCode(candidate);
  if (!fixed) {
    return undefined;
  }

  const directMatch = fixed as AppLanguage;
  if (SUPPORTED_APP_LANGUAGES.has(directMatch)) {
    return directMatch;
  }

  const base = fixed.split('-')[0] as AppLanguage;
  if (SUPPORTED_APP_LANGUAGES.has(base)) {
    return base;
  }

  return undefined;
}

export function sanitizeAppLanguageSetting(
  appLanguage: string | AppLanguage | null | undefined
): AppLanguage {
  if (!appLanguage) {
    return DEFAULT_APP_LANGUAGE;
  }

  const values = `${appLanguage}`.split(LANGUAGE_SEPARATOR);
  for (const value of values) {
    const normalized = normalizeAppLanguageCandidate(value.trim());
    if (normalized) {
      return normalized;
    }
  }

  return DEFAULT_APP_LANGUAGE;
}

export function findSupportedAppLanguage(
  languageTags: (string | undefined)[]
): AppLanguage {
  for (const tag of languageTags) {
    if (!tag) continue;
    const normalized = normalizeAppLanguageCandidate(tag.trim());
    if (normalized) {
      return normalized;
    }
  }
  return DEFAULT_APP_LANGUAGE;
}

export function code2ToCode3(lang: string): string {
  if (lang.length === 2) {
    return LANGUAGES_MAP_CODE2[lang]?.code3 || lang;
  }
  return lang;
}

export function code3ToCode2(lang: string): string {
  if (lang.length === 3) {
    return LANGUAGES_MAP_CODE3[lang]?.code2 || lang;
  }
  return lang;
}

export function code3ToCode2Strict(lang: string): string | undefined {
  if (lang.length === 3) {
    return LANGUAGES_MAP_CODE3[lang]?.code2;
  }
  return undefined;
}

export function languageName(language: Language, appLang: string): string {
  if (typeof (Intl as any).DisplayNames !== 'function') {
    return language.name;
  }

  try {
    const displayNames = new Intl.DisplayNames([appLang], {
      type: 'language',
      fallback: 'none',
      languageDisplay: 'standard',
    });
    const translatedName = displayNames.of(language.code2);
    if (translatedName) {
      return translatedName[0].toLocaleUpperCase() + translatedName.slice(1);
    }
  } catch (err) {
    if (!(err instanceof RangeError)) {
      throw err;
    }
  }

  return language.name;
}

export function codeToLanguageName(lang2or3: string, appLang: string): string {
  const code2 = code3ToCode2(lang2or3);
  const knownLanguage = LANGUAGES_MAP_CODE2[code2];
  return knownLanguage ? languageName(knownLanguage, appLang) : code2;
}

export function fixLegacyLanguageCode(
  code: string | null | undefined
): string | null | undefined {
  if (!code) {
    return code;
  }
  if (code === 'in') {
    return 'id';
  }
  if (code === 'iw') {
    return 'he';
  }
  if (code === 'ji') {
    return 'yi';
  }
  return code;
}
