import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { ApiResponse } from '~/types/api'
import type { Order, OrderList, OrderStatus } from '~/types/orderSchema'

type StatusFilter = OrderStatus | 'all'

export const useOrderStore = defineStore('order', () => {
  const orders = ref<Order[]>([])
  const total = ref(0)
  const page = ref(1)
  const pageSize = ref(10)
  const status = ref<StatusFilter>('all')
  const loading = ref(false)
  const error = ref<string | null>(null)

  const totalPages = computed(() => Math.max(1, Math.ceil(total.value / pageSize.value)))
  const isEmpty = computed(() => !loading.value && !error.value && orders.value.length === 0)

  /**
   * 拉取订单列表。
   * 注意两处修过的坑：
   * 1. 接口是 { code, message, data: { list, total } } 信封结构，必须解两层；
   * 2. 这里用 $fetch 而不是 useFetch —— store action 里调 useFetch 会绑定到调用它的组件实例，
   *    多次触发和 SSR 状态下行为都不可控。
   */
  async function fetchOrders(patch: { page?: number; status?: StatusFilter } = {}) {
    if (patch.status !== undefined) {
      status.value = patch.status
      page.value = 1
    }
    if (patch.page !== undefined) {
      page.value = patch.page
    }

    loading.value = true
    error.value = null

    try {
      const res = await $fetch<ApiResponse<OrderList>>('/api/v1/orders', {
        query: {
          page: page.value,
          pageSize: pageSize.value,
          ...(status.value === 'all' ? {} : { status: status.value })
        }
      })

      if (res.code !== 0) throw new Error(res.message || '接口返回异常')

      orders.value = res.data.list
      total.value = res.data.total
      page.value = res.data.page
    } catch (e) {
      orders.value = []
      total.value = 0
      error.value = extractErrorMessage(e, '加载订单失败')
    } finally {
      loading.value = false
    }
  }

  function reset() {
    orders.value = []
    total.value = 0
    page.value = 1
    status.value = 'all'
    error.value = null
  }

  return { orders, total, page, pageSize, status, loading, error, totalPages, isEmpty, fetchOrders, reset }
})
