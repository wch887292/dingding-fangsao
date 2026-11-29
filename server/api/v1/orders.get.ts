import { orderQuerySchema } from '~/types/orderSchema'

// GET /api/v1/orders?page=1&pageSize=10&status=doing —— 订单含客户手机与地址，仅员工可读
export default defineEventHandler((event) => {
  requireStaff(event)

  // 用 safeParse 而不是 parse：参数不合法应返回 400，而不是抛 ZodError 变成 500
  const parsed = orderQuerySchema.safeParse(getQuery(event))
  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: parsed.error.issues[0]?.message ?? '查询参数不合法'
    })
  }

  return ok(listOrders(parsed.data))
})
