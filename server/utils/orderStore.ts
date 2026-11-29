import { randomUUID } from 'node:crypto'
import type { Order, OrderCreateInput, OrderList, OrderQuery, OrderStats } from '~/types/orderSchema'
import { findServiceByName } from '~/utils/constants'
import { seedOrders } from './mock'

/**
 * 内存订单仓储：单进程演示用，重启即重置。
 * 换成数据库时只需替换本文件的四个导出函数，接口层不用动。
 */
const orders: Order[] = seedOrders()

export function listOrders(query: OrderQuery): OrderList {
  const filtered = query.status ? orders.filter((o) => o.status === query.status) : orders
  // 按下单时间倒序，分页结果才稳定
  const sorted = [...filtered].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  const start = (query.page - 1) * query.pageSize

  return {
    list: sorted.slice(start, start + query.pageSize),
    total: sorted.length,
    page: query.page,
    pageSize: query.pageSize
  }
}

export function findOrderById(id: string): Order | null {
  return orders.find((o) => o.id === id) ?? null
}

/** 概览统计：按状态计数 + 有效营收（剔除已退款） */
export function orderStats(): OrderStats {
  const stats: OrderStats = { total: orders.length, pending: 0, doing: 0, done: 0, refunded: 0, validAmountCents: 0 }

  for (const o of orders) {
    stats[o.status] += 1
    if (o.status !== 'refunded') stats.validAmountCents += o.amountCents
  }

  return stats
}

export function createOrder(input: OrderCreateInput): Order {
  const service = findServiceByName(input.serviceName)
  if (!service) {
    throw createError({ statusCode: 400, statusMessage: `未知的服务项目：${input.serviceName}` })
  }

  const order: Order = {
    id: randomUUID(),
    status: 'pending',
    serviceName: service.name,
    amountCents: service.priceCents,
    createdAt: new Date().toISOString(),
    scheduledAt: input.scheduledAt,
    contactName: input.contactName,
    contactPhone: input.contactPhone,
    address: input.address,
    remark: input.remark
  }

  orders.push(order)
  return order
}
