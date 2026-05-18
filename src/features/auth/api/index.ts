import { getProfile } from './getProfile';
import { login } from './login';
import { logout } from './logout';
import { refreshTokenApi } from './refreshToken';
import { register } from './register';
import { resetPasswordApi } from './resetPassword';

export { login as loginApi } from './login';
export { register as registerApi } from './register';
export { resetPasswordApi } from './resetPassword';
export { refreshTokenApi } from './refreshToken';
export { logout as logoutApi } from './logout';
export { getProfile as getCurrentUserApi } from './getProfile';

export const authApi = {
  login: login,
  register: register,
  resetPassword: resetPasswordApi,
  refreshToken: refreshTokenApi,
  logout: logout,
  getCurrentUser: getProfile,
};
