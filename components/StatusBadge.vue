<script setup lang="ts">
import type { OrderStatus } from '~/types/orderSchema'

const props = defineProps<{ status: OrderStatus }>()

// 类名必须写成完整字符串，Tailwind 才能静态扫描到
const styles: Record<OrderStatus, string> = {
  pending: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  doing: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300',
  done: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  refunded: 'bg-slate-200 text-slate-600 dark:bg-slate-500/20 dark:text-slate-300'
}

const label = computed(() => orderStatusLabel[props.status])
const cls = computed(() => styles[props.status])
</script>

<template>
  <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium" :class="cls">
    {{ label }}
  </span>
</template>
