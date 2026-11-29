/** 统一响应信封：成功固定 code=0；失败由 createError 抛出 HTTP 状态码 + statusMessage */
export interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

export interface ApiErrorBody {
  statusCode?: number
  statusMessage?: string
  message?: string
  data?: unknown
}
