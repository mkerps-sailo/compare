import type { TApiErrorResponse, TApiSuccessResponse } from '@common';

export function errResponseFn(
  code: number,
  message: TApiErrorResponse['error']['message'],
): TApiErrorResponse {
  return {
    success: false,
    error: {
      code: code,
      message: message,
    },
  };
}

export function successResponseFn<T = unknown>(
  data: T,
  total?: number,
): TApiSuccessResponse<T> {
  const result: TApiSuccessResponse<T> = {
    success: true,
    data,
  };

  return total ? { ...result, meta: { total } } : result;
}
