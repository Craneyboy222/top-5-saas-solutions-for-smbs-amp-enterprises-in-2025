/* Common types */

/**
 * Pagination parameters
 */
export interface PaginationParams {
  page: number;
  pageSize: number;
}

/**
 * Sorting options
 */
export interface SortOptions {
  field: string;
  order: 'asc' | 'desc';
}
