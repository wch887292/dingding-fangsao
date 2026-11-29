<script setup lang="ts">
import { roleLabel } from '~/types/user'

const userStore = useUserStore()
const router = useRouter()
const loggingOut = ref(false)

const roleText = computed(() => (userStore.role ? roleLabel[userStore.role] : '未登录'))

async function handleLogout() {
  loggingOut.value = true
  try {
    await $fetch('/api/auth/logout', { method: 'POST' })
  } catch {
    // 退出接口失败不影响前端清理
  } finally {
    userStore.logout()
    loggingOut.value = false
    await router.push('/login')
  }
}
</script>

<template>
  <div class="min-h-screen bg-surface text-ink">
    <div class="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 lg:flex-row">
      <aside class="shrink-0 lg:w-56">
        <NuxtLink to="/" class="flex items-center gap-2 font-bold text-brand-600">
          <span class="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-sm text-white">叮</span>
          叮叮房嫂 · 后台
        </NuxtLink>

        <nav class="mt-5 space-y-1 text-sm">
          <NuxtLink
            to="/admin"
            exact-active-class="bg-brand-50 text-brand-700 dark:bg-white/10"
            class="block rounded-lg px-3 py-2 hover:bg-brand-50 dark:hover:bg-white/5"
          >
            订单概览
          </NuxtLink>
          <NuxtLink
            to="/admin/orders"
            active-class="bg-brand-50 text-brand-700 dark:bg-white/10"
            class="block rounded-lg px-3 py-2 hover:bg-brand-50 dark:hover:bg-white/5"
          >
            订单管理
          </NuxtLink>
          <NuxtLink to="/m" class="block rounded-lg px-3 py-2 hover:bg-brand-50 dark:hover:bg-white/5">
            前台 H5
          </NuxtLink>
        </nav>

        <div class="mt-6 rounded-xl2 border border-line p-3 text-xs text-muted">
          <p class="font-medium text-ink">{{ userStore.user?.name ?? '未登录' }}</p>
          <p class="mt-0.5">{{ roleText }}</p>
          <button
            type="button"
            class="mt-2 text-brand-600 hover:underline disabled:opacity-60"
            :disabled="loggingOut"
            @click="handleLogout"
          >
            {{ loggingOut ? '退出中…' : '退出登录' }}
          </button>
        </div>
      </aside>

      <main class="min-w-0 flex-1">
        <slot />
      </main>
    </div>
  </div>
</template>
