import * as Sentry from '@sentry/node';

export const logInfo = (message: string) => {
  console.info(message);
  Sentry.captureMessage(message, 'info');
};

export const logError = (error: Error) => {
  console.error(error);
  Sentry.captureException(error);
};

export const logWarning = (message: string) => {
  console.warn(message);
  Sentry.captureMessage(message, 'warning');
};