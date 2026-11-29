import { orderCreateSchema } from '~/types/orderSchema'

// POST /api/v1/orders —— 前台预约下单，游客可用；金额由服务端按服务目录计算，不接受前端传价格
export default defineEventHandler(async (event) => {
  const parsed = orderCreateSchema.safeParse(await readBody(event))
  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: parsed.error.issues[0]?.message ?? '预约信息不合法',
      data: { issues: parsed.error.issues }
    })
  }

  return ok(createOrder(parsed.data), '预约成功')
})
