import { User } from '@/features/user/types';
import APIManager from '@/managers/APIManager';

export const getProfile = () => APIManager.GET<User>('/api/v1/auth/me');
