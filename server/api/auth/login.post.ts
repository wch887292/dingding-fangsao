import { z } from 'zod'

const loginSchema = z.object({
  phone: z.string().regex(/^1[3-9]\d{9}$/, '请填写正确的手机号'),
  password: z.string().min(6, '密码至少 6 位').max(64)
})

// POST /api/auth/login —— 演示登录，成功写入 HttpOnly 会话 Cookie
export default defineEventHandler(async (event) => {
  const parsed = loginSchema.safeParse(await readBody(event))
  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: parsed.error.issues[0]?.message ?? '登录参数不合法'
    })
  }

  const user = authenticate(parsed.data.phone, parsed.data.password)
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: '手机号或密码不正确' })
  }

  startSession(event, user)
  return ok(user, '登录成功')
})
