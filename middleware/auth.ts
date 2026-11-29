import type { ApiResponse } from '~/types/api'
import type { User } from '~/types/user'

/**
 * 后台路由守卫：未登录跳登录页，非员工角色回落前台。
 * 服务端渲染时用 useRequestFetch 透传 Cookie，避免 SSR 阶段误判为未登录。
 */
export default defineNuxtRouteMiddleware(async (to) => {
  const userStore = useUserStore()

  if (!userStore.user) {
    try {
      const res = import.meta.server
        ? await useRequestFetch()<ApiResponse<User>>('/api/auth/me')
        : await $fetch<ApiResponse<User>>('/api/auth/me')
      if (res?.data) userStore.setUser(res.data)
    } catch {
      // 401/网络异常统一按未登录处理
    }
  }

  if (!userStore.user) {
    return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
  }

  if (!userStore.isStaff) {
    return navigateTo('/m')
  }
})
