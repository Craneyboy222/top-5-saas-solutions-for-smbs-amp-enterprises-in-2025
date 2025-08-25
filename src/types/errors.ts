/* Error types */

/**
 * Application Error interface
 */
export interface AppError {
  code: string;
  message: string;
  details?: string;
}
