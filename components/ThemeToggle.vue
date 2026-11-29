<script setup lang="ts">
// 深色模式：首屏由 onMounted 应用，避免服务端与客户端渲染结果不一致
const STORAGE_KEY = 'dd-theme'
const isDark = ref(false)

function apply(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark)
}

onMounted(() => {
  const saved = localStorage.getItem(STORAGE_KEY)
  isDark.value = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  apply(isDark.value)
})

function toggle() {
  isDark.value = !isDark.value
  apply(isDark.value)
  localStorage.setItem(STORAGE_KEY, isDark.value ? 'dark' : 'light')
}
</script>

<template>
  <button
    type="button"
    class="grid h-9 w-9 place-items-center rounded-lg border border-line text-sm transition hover:bg-brand-50 dark:hover:bg-white/5"
    :aria-pressed="isDark"
    :title="isDark ? '切换到浅色模式' : '切换到深色模式'"
    @click="toggle"
  >
    <span aria-hidden="true">{{ isDark ? '☀' : '☾' }}</span>
    <span class="sr-only">{{ isDark ? '切换到浅色模式' : '切换到深色模式' }}</span>
  </button>
</template>
