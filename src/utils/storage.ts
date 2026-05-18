import { createMMKV } from 'react-native-mmkv';

const storage = createMMKV({ id: 'com.teaser.teko' });

const prefixKey = (key: string) => `com.teaser.teko.${key}`;

export const getItem = (key: string): string | undefined =>
  storage.getString(prefixKey(key));

export const setItem = (key: string, value: string): void =>
  storage.set(prefixKey(key), value);

export const removeItem = (key: string): boolean =>
  storage.remove(prefixKey(key));

export const getInteger = (key: string): number | undefined =>
  storage.getNumber(prefixKey(key));

export const getFloat = (key: string): number | undefined =>
  storage.getNumber(prefixKey(key));

export const setNumber = (key: string, value: number): void =>
  storage.set(prefixKey(key), value);

export const getBoolean = (key: string): boolean | undefined =>
  storage.getBoolean(prefixKey(key));

export const setBoolean = (key: string, value: boolean): void =>
  storage.set(prefixKey(key), value);

export const getJson = <T = unknown>(key: string): T | null => {
  const value = storage.getString(prefixKey(key));
  try {
    return value !== undefined ? (JSON.parse(value) as T) : null;
  } catch {
    return null;
  }
};

export const setJson = (key: string, value: unknown): void =>
  storage.set(prefixKey(key), JSON.stringify(value));
