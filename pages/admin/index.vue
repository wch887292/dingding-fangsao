<script setup lang="ts">
import type { ApiResponse } from '~/types/api'
import type { OrderStats } from '~/types/orderSchema'

definePageMeta({ layout: 'admin', middleware: 'auth' })

useSeoMeta({ title: '订单概览 · 叮叮房嫂' })

const orderStore = useOrderStore()

// useFetch 在 SSR 会透传 Cookie，后台首屏就能拿到统计，不必等客户端二次请求
const { data: statsRes, error: statsError } = await useFetch<ApiResponse<OrderStats>>('/api/v1/orders/stats')
const stats = computed(() => statsRes.value?.data ?? null)

onMounted(() => orderStore.fetchOrders({ status: 'all' }))

const cards = computed(() => {
  const s = stats.value
  return [
    { label: '订单总数', value: s ? String(s.total) : '—', hint: '全部状态' },
    { label: '待接单', value: s ? String(s.pending) : '—', hint: '需尽快派单' },
    { label: '服务中', value: s ? String(s.doing) : '—', hint: '房嫂已上门' },
    { label: '已完成', value: s ? String(s.done) : '—', hint: '含已退款 ' + (s ? s.refunded : 0) + ' 单' }
  ]
})
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold">订单概览</h1>
    <p class="mt-1 text-sm text-muted">数据来自内存演示仓储，重启服务后重置。</p>

    <p v-if="statsError" class="mt-4 rounded-xl2 bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-300">
      {{ extractErrorMessage(statsError, '统计数据加载失败') }}
    </p>

    <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="c in cards" :key="c.label" class="card">
        <p class="text-sm text-muted">{{ c.label }}</p>
        <p class="mt-2 text-2xl font-bold">{{ c.value }}</p>
        <p class="mt-1 text-xs text-muted">{{ c.hint }}</p>
      </div>
    </div>

    <div class="mt-6 card">
      <p class="text-sm text-muted">有效营收（剔除已退款）</p>
      <p class="mt-2 text-2xl font-bold text-brand-700">
        {{ stats ? formatPrice(stats.validAmountCents) : '—' }}
      </p>
    </div>

    <section class="mt-10">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-bold">最近订单</h2>
        <NuxtLink to="/admin/orders" class="text-sm text-brand-700 hover:underline">查看全部 →</NuxtLink>
      </div>

      <p v-if="orderStore.loading" class="mt-4 text-sm text-muted">加载中…</p>
      <p v-else-if="orderStore.error" class="mt-4 text-sm text-red-500">{{ orderStore.error }}</p>
      <template v-else>
        <div class="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <OrderCard v-for="o in orderStore.orders.slice(0, 6)" :key="o.id" :order="o" />
        </div>
        <p v-if="orderStore.isEmpty" class="mt-4 text-sm text-muted">暂无订单。</p>
      </template>
    </section>
  </div>
</template>
