import APIManager from '@/managers/APIManager';

export const logout = () => APIManager.POST<null>('/v1/logout', undefined);
