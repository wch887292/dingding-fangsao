import { createHmac, timingSafeEqual } from 'node:crypto'
import type { H3Event } from 'h3'
import { isStaffRole } from '~/types/user'
import type { User, UserRole } from '~/types/user'

export const SESSION_COOKIE = 'dd_session'
const SESSION_TTL_SECONDS = 60 * 60 * 8

interface DemoAccount {
  phone: string
  password: string
  user: User
}

/**
 * 演示账号。生产环境必须改为数据库 + 加盐哈希（bcrypt/argon2），
 * 这里明文只是为了本地联调，任何真实密钥都不要写进仓库。
 */
const DEMO_ACCOUNTS: DemoAccount[] = [
  { phone: '13800000001', password: '123456', user: { id: 'u_admin', name: '张管理', role: 'admin', phone: '13800000001' } },
  { phone: '13800000002', password: '123456', user: { id: 'u_operator', name: '李运营', role: 'operator', phone: '13800000002' } },
  { phone: '13800000003', password: '123456', user: { id: 'u_finance', name: '王财务', role: 'finance', phone: '13800000003' } },
  { phone: '13900000000', password: '123456', user: { id: 'u_customer', name: '陈先生', role: 'user', phone: '13900000000' } }
]

interface TokenPayload {
  sub: string
  role: UserRole
  exp: number
}

function getSecret(): string {
  return useRuntimeConfig().authSecret
}

function sign(payload: string): string {
  return createHmac('sha256', getSecret()).update(payload).digest('base64url')
}

export function issueToken(user: User): string {
  const payload: TokenPayload = {
    sub: user.id,
    role: user.role,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS
  }
  const body = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url')
  return `${body}.${sign(body)}`
}

export function verifyToken(token: string): TokenPayload | null {
  const [body, signature] = token.split('.')
  if (!body || !signature) return null

  const expected = sign(body)
  if (signature.length !== expected.length) return null
  if (!timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null

  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as TokenPayload
    if (typeof payload.exp !== 'number' || payload.exp * 1000 < Date.now()) return null
    return payload
  } catch {
    return null
  }
}

export function authenticate(phone: string, password: string): User | null {
  const account = DEMO_ACCOUNTS.find((a) => a.phone === phone)
  if (!account || account.password !== password) return null
  return account.user
}

// 命名避开 h3 自带的 setSession/clearSession，防止 auto-import 同名覆盖
export function startSession(event: H3Event, user: User): void {
  setCookie(event, SESSION_COOKIE, issueToken(user), {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
    // 只有 https 请求才加 Secure，本地 http 调试也能登录
    secure: getRequestProtocol(event) === 'https'
  })
}

export function endSession(event: H3Event): void {
  deleteCookie(event, SESSION_COOKIE, { path: '/' })
}

export function getSessionUser(event: H3Event): User | null {
  const token = getCookie(event, SESSION_COOKIE)
  if (!token) return null

  const payload = verifyToken(token)
  if (!payload) return null

  const account = DEMO_ACCOUNTS.find((a) => a.user.id === payload.sub)
  return account?.user ?? null
}

/** 需要登录：未登录返回 401 */
export function requireUser(event: H3Event): User {
  const user = getSessionUser(event)
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: '请先登录' })
  }
  return user
}

/** 需要员工身份：普通用户访问后台数据返回 403 */
export function requireStaff(event: H3Event): User {
  const user = requireUser(event)
  if (!isStaffRole(user.role)) {
    throw createError({ statusCode: 403, statusMessage: '当前账号无权查看订单数据' })
  }
  return user
}
