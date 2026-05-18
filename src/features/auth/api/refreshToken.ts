import type { ApiEnvelope } from '@/types/api';

import type { RefreshResponseDto } from '../types';

export const refreshTokenApi = async (
  refreshToken: string
): Promise<RefreshResponseDto> => {
  const axios = (await import('axios')).default;
  const apiUrl = process.env.EXPO_PUBLIC_API_URL;

  const response = await axios.post<ApiEnvelope<RefreshResponseDto>>(
    `${apiUrl}/auth/refresh`,
    {},
    {
      headers: {
        Authorization: `Bearer ${refreshToken}`,
      },
    }
  );

  const envelope = response.data;
  const code = parseInt(envelope?.meta?.code || '999999', 10);

  if (code >= 1000 || !envelope?.data) {
    throw new Error(envelope?.meta?.message || 'Token refresh failed');
  }

  return envelope.data;
};
