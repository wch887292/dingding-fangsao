// POST /api/auth/logout —— 清除会话 Cookie
export default defineEventHandler((event) => {
  endSession(event)
  return ok({ ok: true }, '已退出登录')
})
