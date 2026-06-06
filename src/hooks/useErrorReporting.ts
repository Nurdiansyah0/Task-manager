'use client';

import { useEffect } from 'react';

const DEVELOPER_EMAIL = 'nudiansyahdian28.adv@gmail.com';

export const useErrorReporting = () => {
  useEffect(() => {
    const handleError = (event: ErrorEvent | PromiseRejectionEvent) => {
      const error = 'reason' in event ? event.reason : event.error;
      const message = error?.message || 'Unknown error';
      const stack = error?.stack || 'No stack trace';

      console.error('Captured Error:', message);

      // In a real app, you would send this to a service like Sentry or a backend.
      // For this prototype, we log it and indicate where it would be sent.
      console.info(`Debug info would be sent to: ${DEVELOPER_EMAIL}`);
      
      // Optional: You could trigger a mailto link or a custom alert in debug mode
      // if (process.env.NODE_ENV === 'development') {
      //   window.location.href = `mailto:${DEVELOPER_EMAIL}?subject=App Error Report&body=${encodeURIComponent(message + '\n\n' + stack)}`;
      // }
    };

    window.addEventListener('error', handleError);
    window.addEventListener('unhandledrejection', handleError);

    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleError);
    };
  }, []);
};
