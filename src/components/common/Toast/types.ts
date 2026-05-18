export type ToastType = 'info' | 'success' | 'error' | 'warning';

export type ToastPosition = 'top' | 'bottom';

export interface ToastConfig {
  id: string;
  type: ToastType;
  title: string;
  message: string;
  duration?: number;
  position?: ToastPosition;
}

export interface ToastContextValue {
  showToast: (config: Omit<ToastConfig, 'id'>) => void;
  hideToast: (id: string) => void;
}
