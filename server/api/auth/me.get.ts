// GET /api/auth/me —— 前端守卫用来恢复登录态
export default defineEventHandler((event) => {
  const user = getSessionUser(event)
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: '未登录' })
  }
  return ok(user)
})
