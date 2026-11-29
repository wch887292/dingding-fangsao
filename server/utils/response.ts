import type { ApiResponse } from '~/types/api'

/** 统一成功响应：{ code: 0, message, data } */
export function ok<T>(data: T, message = 'ok'): ApiResponse<T> {
  return { code: 0, message, data }
}
