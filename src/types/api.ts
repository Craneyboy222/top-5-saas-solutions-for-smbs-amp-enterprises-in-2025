/* API types */

/**
 * API Response with generic data type
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Paginated API Response
 */
export interface PaginatedResponse<T> extends ApiResponse<T> {
  total: number;
  page: number;
  pageSize: number;
}

/**
 * API Error
 */
export interface ApiError {
  message: string;
  code: string;
}
