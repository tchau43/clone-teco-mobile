import { useState, useEffect, useRef, useMemo } from 'react';

import { useNotifications } from './useNotifications';
import type { Notification } from '../types';

const DEBOUNCE_DELAY = 300;

interface UseNotificationSearchResult {
  query: string;
  setQuery: (query: string) => void;
  debouncedQuery: string;
  results: Notification[];
  isLoading: boolean;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  fetchNextPage: () => void;
}

export function useNotificationSearch(): UseNotificationSearchResult {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setDebouncedQuery(query);
    }, DEBOUNCE_DELAY);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [query]);

  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useNotifications({
      search: debouncedQuery || undefined,
    });

  const results = useMemo(
    () =>
      debouncedQuery.length > 0
        ? (data?.pages.flatMap(page => page.notifications) ?? [])
        : [],
    [data, debouncedQuery]
  );

  return {
    query,
    setQuery,
    debouncedQuery,
    results,
    isLoading,
    isFetchingNextPage,
    hasNextPage: hasNextPage ?? false,
    fetchNextPage,
  };
}
