export const createSuccessResponse = (data: any, message: string = 'Success') => ({
  status: 'success',
  message,
  data
});

export const createErrorResponse = (message: string, errors: any = null) => ({
  status: 'error',
  message,
  errors
});