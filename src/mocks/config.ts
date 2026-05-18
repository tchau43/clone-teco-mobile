const parsedDelay = Number(process.env.EXPO_PUBLIC_MOCK_DELAY);

export const mockConfig = {
  enabled: process.env.EXPO_PUBLIC_USE_MOCK_API === 'true',
  delay: Number.isFinite(parsedDelay) ? parsedDelay : 500,
  onNoMatch: 'passthrough' as const,
};
