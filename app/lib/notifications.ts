import toast from 'react-hot-toast';

/**
 * Show a success notification
 */
export const showSuccess = (message: string) => {
  toast.success(message, {
    style: {
      background: '#10b981',
      color: '#fff',
    },
  });
};

/**
 * Show an error notification
 */
export const showError = (message: string) => {
  toast.error(message, {
    style: {
      background: '#ef4444',
      color: '#fff',
    },
  });
};

/**
 * Show an info notification
 */
export const showInfo = (message: string) => {
  toast(message, {
    icon: 'ℹ️',
    style: {
      background: '#3b82f6',
      color: '#fff',
    },
  });
};

/**
 * Show a warning notification
 */
export const showWarning = (message: string) => {
  toast(message, {
    icon: '⚠️',
    style: {
      background: '#f59e0b',
      color: '#fff',
    },
  });
};

/**
 * Show a loading notification
 * Returns a toast id that can be used to dismiss it
 */
export const showLoading = (message: string = 'Loading...') => {
  return toast.loading(message);
};

/**
 * Dismiss a specific toast by id
 */
export const dismissToast = (toastId: string) => {
  toast.dismiss(toastId);
};

/**
 * Dismiss all toasts
 */
export const dismissAllToasts = () => {
  toast.dismiss();
};
