import { orderIdParamSchema } from '~/types/orderSchema'

// GET /api/v1/orders/:id —— 详情同样含隐私字段，仅员工可读
export default defineEventHandler((event) => {
  requireStaff(event)

  const parsed = orderIdParamSchema.safeParse({ id: getRouterParam(event, 'id') ?? '' })
  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: parsed.error.issues[0]?.message ?? '参数校验失败'
    })
  }

  const order = findOrderById(parsed.data.id)
  if (!order) {
    throw createError({ statusCode: 404, statusMessage: '订单不存在' })
  }

  return ok(order)
})
