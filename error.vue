<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => props.error?.statusCode === 404)
const title = computed(() => (isNotFound.value ? '页面不存在' : '服务出错了'))
const detail = computed(() => props.error?.statusMessage || props.error?.message || '请稍后重试')

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-4 text-center">
    <p class="font-mono text-5xl font-bold text-brand-600">{{ error?.statusCode ?? 500 }}</p>
    <h1 class="mt-4 text-xl font-bold">{{ title }}</h1>
    <p class="mt-2 text-sm text-muted">{{ detail }}</p>
    <button type="button" class="btn-primary mt-8" @click="goHome">返回首页</button>
  </div>
</template>
