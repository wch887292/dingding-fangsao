// GET /api/v1/orders/stats —— 后台概览统计（静态路由优先于 /orders/:id）
export default defineEventHandler((event) => {
  requireStaff(event)
  return ok(orderStats())
})
