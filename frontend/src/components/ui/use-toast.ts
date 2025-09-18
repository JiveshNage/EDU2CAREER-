import * as React from 'react';

// Define the shape of a toast
interface Toast {
  id: number;
  title: string;
  description?: string;
  variant?: 'default' | 'destructive';
}

// Define the shape of the context
interface ToastContextType {
  toast: (newToast: Omit<Toast, 'id'>) => void;
  removeToast: (id: number) => void;
  toasts: Toast[];
}

// Create the context
const ToastContext = React.createContext<ToastContextType | undefined>(undefined);

// Custom hook to use the toast context
export const useToast = () => {
  const context = React.useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

// Provider component
export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  const toast = React.useCallback((newToast: Omit<Toast, 'id'>) => {
    // Use a timestamp for a unique ID
    setToasts((prevToasts) => [...prevToasts, { ...newToast, id: Date.now() }]);
  }, []);

  const removeToast = React.useCallback((id: number) => {
    setToasts((prevToasts) => prevToasts.filter((t) => t.id !== id));
  }, []);

  const value = React.useMemo(() => ({ toast, removeToast, toasts }), [toast, removeToast, toasts]);

  return (
    <ToastContext.Provider value={value}>
      {children}
    </ToastContext.Provider>
  );
};
