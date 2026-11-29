import type { OrderStatus } from '~/types/orderSchema'

/** 订单状态文案：用 Record<OrderStatus, ...> 锁死键名，漏配或拼错会在编译期报错 */
export const orderStatusLabel: Record<OrderStatus, string> = {
  pending: '待接单',
  doing: '服务中',
  done: '已完成',
  refunded: '已退款'
}

export interface ServiceItem {
  id: string
  name: string
  priceCents: number
  duration: string
  desc: string
}

/** 服务与定价的唯一来源：前台展示、预约下拉、服务端计价都读这份目录 */
export const SERVICE_CATALOG: ServiceItem[] = [
  { id: 'daily', name: '日常保洁', priceCents: 19900, duration: '约 3 小时', desc: '定期上门，保持居家整洁。' },
  { id: 'storage', name: '深度收纳', priceCents: 29900, duration: '约 4 小时', desc: '空间规划与物品归置。' },
  { id: 'appliance', name: '家电清洗', priceCents: 12900, duration: '约 2 小时', desc: '空调、油烟机专业拆洗。' },
  { id: 'deep', name: '开荒保洁', priceCents: 39900, duration: '约 6 小时', desc: '装修后除尘除胶，入住前必做。' }
]

export function findServiceByName(name: string): ServiceItem | undefined {
  return SERVICE_CATALOG.find((s) => s.name === name)
}
