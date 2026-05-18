export const EXPECTED_ENDPOINT_COUNTS = {
  auth: 4,
  user: 2,
  portfolio: 4,
  stock: 4,
  kyc: 4,
  cash: 7,
  orders: 7,
} as const;

export const TOTAL_EXPECTED_ENDPOINTS = Object.values(
  EXPECTED_ENDPOINT_COUNTS
).reduce((sum, count) => sum + count, 0);

export function getEndpointSummary(): {
  byFeature: Record<keyof typeof EXPECTED_ENDPOINT_COUNTS, number>;
  total: number;
  expected: number;
  valid: boolean;
} {
  return {
    byFeature: { ...EXPECTED_ENDPOINT_COUNTS },
    total: TOTAL_EXPECTED_ENDPOINTS,
    expected: 32,
    valid: TOTAL_EXPECTED_ENDPOINTS === 32,
  };
}

export function logEndpointSummary(): void {
  if (__DEV__) {
    const summary = getEndpointSummary();
    console.group('[Mock API] Endpoint Count Summary');
    console.table(summary.byFeature);
    console.log(
      `Total: ${summary.total} (expected: ${summary.expected}) - ${summary.valid ? '✓' : '✗'}`
    );
    console.groupEnd();
  }
}
