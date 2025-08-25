/* Validation types */

/**
 * Validation Error interface
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Validation Result interface
 */
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}
