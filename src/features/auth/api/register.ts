import APIManager from '@/managers/APIManager';

import type { RegisterInput, RegisterResponse } from '../types';

export const register = (userData: RegisterInput) =>
  APIManager.POST<RegisterResponse>('/api/v1/auth/email/register', userData);
