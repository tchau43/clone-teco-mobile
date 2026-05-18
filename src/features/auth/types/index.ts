import { User } from '@/features/user/types';
export * from '../schemas/validation';

export type KycStatus = 'incomplete' | 'pending' | 'approved' | 'rejected';

export type LoginResponse = {
  token: string;
  refreshToken: string;
  user: User;
};

export type RegisterResponse = {
  userId: string;
  email: string;
  requiresVerification: boolean;
};

export type RefreshResponseDto = {
  token: string;
  refreshToken: string;
};

export type PhoneRegisterResponseDto = {
  sessionId: string;
  expiresIn: number;
  message: string;
};

export type VerifyOtpResponseDto = {
  token: string;
  refreshToken: string;
  user: User;
  requiresPinSetup: boolean;
};

export type CreatePinResponseDto = {
  success: boolean;
  message: string;
};

export type UpdateUserDto = {
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  oldPassword?: string;
};

export type AuthResponse = LoginResponse;

export type LoginError = {
  message: string;
  code?: number;
};
