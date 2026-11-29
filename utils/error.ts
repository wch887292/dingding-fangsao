/** 从 $fetch / useFetch 抛出的错误里取出可读文案：优先后端 statusMessage，其次 message */
export function extractErrorMessage(e: unknown, fallback = '请求失败，请稍后重试'): string {
  if (!e || typeof e !== 'object') return fallback

  const err = e as {
    statusMessage?: unknown
    message?: unknown
    data?: { statusMessage?: unknown; message?: unknown }
  }

  const candidates = [err.data?.statusMessage, err.data?.message, err.statusMessage, err.message]
  for (const c of candidates) {
    if (typeof c === 'string' && c.trim() && !c.startsWith('[')) return c
  }
  return fallback
}
