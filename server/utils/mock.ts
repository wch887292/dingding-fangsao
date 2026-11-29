import type { Order, OrderStatus } from '~/types/orderSchema'

/**
 * 演示种子数据。
 * 时间基准固定为常量：如果每次请求都取 Date.now()，订单顺序、分页结果和服务端渲染
 * 都会随请求变化，容易触发水合不一致。
 * 真实环境这里应改为转发后端服务（runtimeConfig.apiBaseUrl）。
 */
const SEED_BASE = Date.parse('2026-11-29T02:30:00.000Z')
const MINUTE = 60_000

interface SeedRow {
  status: OrderStatus
  serviceName: string
  amountCents: number
  minutesAgo: number
  cleanerName?: string
  contactName: string
  contactPhone: string
  address: string
}

const SEED_ROWS: SeedRow[] = [
  { status: 'pending', serviceName: '日常保洁', amountCents: 19900, minutesAgo: 12, contactName: '陈先生', contactPhone: '13900001111', address: '晋江市青阳街道阳光路 18 号 3 栋 502' },
  { status: 'doing', serviceName: '深度收纳', amountCents: 29900, minutesAgo: 45, cleanerName: '李阿姨', contactName: '林女士', contactPhone: '13900002222', address: '晋江市梅岭街道世纪大道 66 号 A 座 1201' },
  { status: 'done', serviceName: '家电清洗', amountCents: 12900, minutesAgo: 180, cleanerName: '王师傅', contactName: '黄先生', contactPhone: '13900003333', address: '晋江市罗山街道福兴路 9 号 2 单元 802' },
  { status: 'refunded', serviceName: '日常保洁', amountCents: 19900, minutesAgo: 1440, cleanerName: '张姐', contactName: '吴女士', contactPhone: '13900004444', address: '晋江市西园街道双龙路 128 号 5 栋 301' },
  { status: 'done', serviceName: '开荒保洁', amountCents: 39900, minutesAgo: 2880, cleanerName: '李阿姨', contactName: '许先生', contactPhone: '13900005555', address: '晋江市陈埭镇鞋都路 200 号 1 栋 1601' },
  { status: 'pending', serviceName: '家电清洗', amountCents: 12900, minutesAgo: 55, contactName: '蔡女士', contactPhone: '13900006666', address: '晋江市池店镇泉安北路 77 号 6 栋 902' },
  { status: 'doing', serviceName: '日常保洁', amountCents: 19900, minutesAgo: 90, cleanerName: '张姐', contactName: '洪先生', contactPhone: '13900007777', address: '晋江市安海镇兴安路 15 号 2 栋 403' },
  { status: 'done', serviceName: '深度收纳', amountCents: 29900, minutesAgo: 4320, cleanerName: '王师傅', contactName: '赖女士', contactPhone: '13900008888', address: '晋江市磁灶镇陶城路 8 号 1 栋 1102' },
  { status: 'pending', serviceName: '开荒保洁', amountCents: 39900, minutesAgo: 20, contactName: '周先生', contactPhone: '13900009999', address: '晋江市内坑镇工业路 21 号 4 栋 205' },
  { status: 'done', serviceName: '日常保洁', amountCents: 19900, minutesAgo: 5760, cleanerName: '李阿姨', contactName: '曾女士', contactPhone: '13900001010', address: '晋江市东石镇伞都大道 33 号 3 栋 601' },
  { status: 'refunded', serviceName: '家电清洗', amountCents: 12900, minutesAgo: 7200, contactName: '苏先生', contactPhone: '13900002020', address: '晋江市永和镇玉湖路 12 号 2 栋 101' },
  { status: 'done', serviceName: '深度收纳', amountCents: 29900, minutesAgo: 8640, cleanerName: '张姐', contactName: '柯女士', contactPhone: '13900003030', address: '晋江市英林镇英林大道 5 号 7 栋 1503' }
]

/** 生成合法 UUID（z.string().uuid() 校验的是 RFC4122 格式，全 1 的假 ID 会被判 400） */
function seedId(index: number): string {
  return `c1d2e3f4-0001-4a2b-9c3d-${String(index + 1).padStart(12, '0')}`
}

export function seedOrders(): Order[] {
  return SEED_ROWS.map((row, index) => ({
    id: seedId(index),
    status: row.status,
    serviceName: row.serviceName,
    amountCents: row.amountCents,
    createdAt: new Date(SEED_BASE - row.minutesAgo * MINUTE).toISOString(),
    cleanerName: row.cleanerName,
    contactName: row.contactName,
    contactPhone: row.contactPhone,
    address: row.address
  }))
}
