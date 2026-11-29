<script setup lang="ts">
import type { OrderStatus } from '~/types/orderSchema'

definePageMeta({ layout: 'admin', middleware: 'auth' })

useSeoMeta({ title: '订单管理 · 叮叮房嫂' })

const orderStore = useOrderStore()

const statusOptions: { value: OrderStatus | 'all'; label: string }[] = [
  { value: 'all', label: '全部状态' },
  { value: 'pending', label: '待接单' },
  { value: 'doing', label: '服务中' },
  { value: 'done', label: '已完成' },
  { value: 'refunded', label: '已退款' }
]

onMounted(() => orderStore.fetchOrders({ status: 'all' }))

function onStatusChange(e: Event) {
  const value = (e.target as HTMLSelectElement).value as OrderStatus | 'all'
  orderStore.fetchOrders({ status: value })
}

function goPage(page: number) {
  if (page < 1 || page > orderStore.totalPages) return
  orderStore.fetchOrders({ page })
}
</script>

<template>
  <div>
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 class="text-2xl font-bold">订单管理</h1>
        <p class="mt-1 text-sm text-muted">共 {{ orderStore.total }} 单，当前第 {{ orderStore.page }} / {{ orderStore.totalPages }} 页</p>
      </div>

      <label class="text-sm">
        <span class="sr-only">按状态筛选</span>
        <select class="field w-36" :value="orderStore.status" @change="onStatusChange">
          <option v-for="opt in statusOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
        </select>
      </label>
    </div>

    <p v-if="orderStore.loading" class="mt-6 text-sm text-muted">加载中…</p>
    <p v-else-if="orderStore.error" class="mt-6 rounded-xl2 bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-300">
      {{ orderStore.error }}
    </p>
    <template v-else>
      <div class="mt-6 overflow-x-auto rounded-xl2 border border-line">
        <table class="w-full min-w-[720px] text-sm">
          <thead class="bg-brand-50/60 text-left text-xs text-muted dark:bg-white/5">
            <tr>
              <th class="px-3 py-2 font-medium">单号</th>
              <th class="px-3 py-2 font-medium">服务</th>
              <th class="px-3 py-2 font-medium">客户</th>
              <th class="px-3 py-2 font-medium">状态</th>
              <th class="px-3 py-2 text-right font-medium">金额</th>
              <th class="px-3 py-2 font-medium">下单时间</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="o in orderStore.orders" :key="o.id" class="border-t border-line">
              <td class="px-3 py-2 font-mono text-xs">{{ o.id.slice(0, 8) }}</td>
              <td class="px-3 py-2">{{ o.serviceName }}</td>
              <td class="px-3 py-2">
                <span>{{ o.contactName ?? '—' }}</span>
                <span v-if="o.contactPhone" class="ml-2 font-mono text-xs text-muted">{{ maskPhone(o.contactPhone) }}</span>
              </td>
              <td class="px-3 py-2"><StatusBadge :status="o.status" /></td>
              <td class="px-3 py-2 text-right font-medium">{{ formatPrice(o.amountCents) }}</td>
              <td class="px-3 py-2 text-muted">{{ formatDateTime(o.createdAt) }}</td>
            </tr>
            <tr v-if="orderStore.isEmpty">
              <td colspan="6" class="px-3 py-8 text-center text-sm text-muted">当前筛选条件下没有订单</td>
            </tr>
          </tbody>
        </table>
      </div>

      <nav class="mt-4 flex items-center justify-between text-sm" aria-label="分页">
        <button type="button" class="btn-ghost px-3 py-1.5" :disabled="orderStore.page <= 1" @click="goPage(orderStore.page - 1)">
          上一页
        </button>
        <span class="text-muted">{{ orderStore.page }} / {{ orderStore.totalPages }}</span>
        <button
          type="button"
          class="btn-ghost px-3 py-1.5"
          :disabled="orderStore.page >= orderStore.totalPages"
          @click="goPage(orderStore.page + 1)"
        >
          下一页
        </button>
      </nav>
    </template>
  </div>
</template>
