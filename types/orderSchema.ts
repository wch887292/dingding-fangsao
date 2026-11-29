import { z } from 'zod'

/**
 * 订单的单一真源：运行时校验 + 类型推导二合一。
 * 前端表单、接口入参、接口出参都复用这里的 schema，避免多处定义漂移。
 */

export const orderStatusSchema = z.enum(['pending', 'doing', 'done', 'refunded'])

export const orderSchema = z.object({
  id: z.string().uuid(),
  status: orderStatusSchema,
  serviceName: z.string().min(1, '服务项目不能为空').max(30),
  amountCents: z.number().int().nonnegative(),
  createdAt: z.string().datetime({ offset: true }),
  scheduledAt: z.string().datetime({ offset: true }).optional(),
  cleanerName: z.string().max(20).optional(),
  contactName: z.string().max(20).optional(),
  contactPhone: z.string().max(20).optional(),
  address: z.string().max(120).optional(),
  remark: z.string().max(200).optional()
})

export const orderListSchema = z.object({
  list: z.array(orderSchema),
  total: z.number().int().nonnegative(),
  page: z.number().int().positive(),
  pageSize: z.number().int().positive()
})

/** 查询参数：query 全是字符串，用 coerce 转换；非法值判 400，而不是静默兜底 */
export const orderQuerySchema = z.object({
  page: z.coerce.number().int().positive().max(10000).default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(10),
  status: orderStatusSchema.optional()
})

export const orderIdParamSchema = z.object({ id: z.string().uuid('订单号格式不正确') })

/** 预约下单入参 */
export const orderCreateSchema = z.object({
  serviceName: z.string().min(1, '请选择服务项目').max(30),
  contactName: z.string().min(1, '请填写联系人').max(20),
  contactPhone: z
    .string()
    .regex(/^1[3-9]\d{9}$/, '请填写正确的手机号'),
  address: z.string().min(5, '请填写详细服务地址').max(120),
  scheduledAt: z.string().datetime({ offset: true }).optional(),
  remark: z.string().max(200).optional()
})

/** 订单概览统计。扁平结构，避免 record(enum) 在不同 zod 版本下的类型差异 */
export const orderStatsSchema = z.object({
  total: z.number().int().nonnegative(),
  pending: z.number().int().nonnegative(),
  doing: z.number().int().nonnegative(),
  done: z.number().int().nonnegative(),
  refunded: z.number().int().nonnegative(),
  validAmountCents: z.number().int().nonnegative()
})

export type OrderStatus = z.infer<typeof orderStatusSchema>
export type Order = z.infer<typeof orderSchema>
export type OrderList = z.infer<typeof orderListSchema>
export type OrderQuery = z.infer<typeof orderQuerySchema>
export type OrderCreateInput = z.infer<typeof orderCreateSchema>
export type OrderStats = z.infer<typeof orderStatsSchema>
