import React, { createContext, useCallback, useState } from 'react';

import Toast from './Toast';
import type { ToastConfig, ToastContextValue } from './types';

export const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastConfig[]>([]);

  const showToast = useCallback((config: Omit<ToastConfig, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    const newToast: ToastConfig = {
      ...config,
      id,
      duration: config.duration ?? 3000,
      position: config.position ?? 'top',
    };

    setToasts((prev) => [...prev, newToast]);
  }, []);

  const hideToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} onDismiss={hideToast} />
      ))}
    </ToastContext.Provider>
  );
};

export default ToastProvider;
