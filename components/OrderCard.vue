<script setup lang="ts">
import type { Order } from '~/types/orderSchema'

defineProps<{ order: Order }>()
</script>

<template>
  <article class="card">
    <header class="flex items-start justify-between gap-3">
      <div>
        <h3 class="font-medium">{{ order.serviceName }}</h3>
        <p class="mt-1 font-mono text-xs text-muted">#{{ order.id.slice(0, 8) }}</p>
      </div>
      <StatusBadge :status="order.status" />
    </header>

    <dl class="mt-4 space-y-1.5 text-sm">
      <div class="flex justify-between gap-2">
        <dt class="text-muted">金额</dt>
        <dd class="font-medium text-brand-700">{{ formatPrice(order.amountCents) }}</dd>
      </div>
      <div class="flex justify-between gap-2">
        <dt class="text-muted">下单时间</dt>
        <dd>{{ formatDateTime(order.createdAt) }}</dd>
      </div>
      <div class="flex justify-between gap-2">
        <dt class="text-muted">服务房嫂</dt>
        <dd>{{ order.cleanerName ?? '待分配' }}</dd>
      </div>
      <div v-if="order.address" class="flex justify-between gap-2">
        <dt class="shrink-0 text-muted">服务地址</dt>
        <dd class="truncate text-right" :title="order.address">{{ order.address }}</dd>
      </div>
      <div v-if="order.contactPhone" class="flex justify-between gap-2">
        <dt class="text-muted">联系电话</dt>
        <dd class="font-mono">{{ maskPhone(order.contactPhone) }}</dd>
      </div>
    </dl>
  </article>
</template>
