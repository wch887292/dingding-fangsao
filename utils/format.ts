// 金额以「分」存储，展示再除 100，避免浮点误差
export function formatPrice(cents: number): string {
  if (!Number.isFinite(cents)) return '—'
  return `¥${(cents / 100).toFixed(2)}`
}

const pad2 = (n: number) => String(n).padStart(2, '0')

/**
 * ISO8601 → 「YYYY-MM-DD HH:mm」。
 * 固定按 UTC+8 输出：服务端（多为 UTC）与浏览器（CST）得到同一串字符，
 * 否则 SSR 水合时会出现文本不一致的告警。
 */
export function formatDateTime(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  const t = new Date(d.getTime() + 8 * 3600_000)
  return `${t.getUTCFullYear()}-${pad2(t.getUTCMonth() + 1)}-${pad2(t.getUTCDate())} ${pad2(t.getUTCHours())}:${pad2(t.getUTCMinutes())}`
}

/** 手机号脱敏，列表页不必暴露完整号码 */
export function maskPhone(phone: string): string {
  if (phone.length < 7) return phone
  return `${phone.slice(0, 3)}****${phone.slice(-4)}`
}
