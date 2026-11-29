<script setup lang="ts">
import type { ApiResponse } from '~/types/api'
import type { User } from '~/types/user'

useSeoMeta({ title: '员工登录 · 叮叮房嫂', description: '叮叮房嫂员工后台登录入口。' })

const route = useRoute()
const userStore = useUserStore()

// 目标页只接受站内路径，避免开放重定向
const redirectTo = computed(() => {
  const r = route.query.redirect
  return typeof r === 'string' && r.startsWith('/') && !r.startsWith('//') ? r : '/admin'
})

const demoAccounts = [
  { phone: '13800000001', role: '管理员' },
  { phone: '13800000002', role: '运营' },
  { phone: '13800000003', role: '财务' },
  { phone: '13900000000', role: '普通用户（仅前台）' }
]

const form = reactive({ phone: '13800000001', password: '123456' })
const submitting = ref(false)
const errorMsg = ref('')

function fill(phone: string) {
  form.phone = phone
  form.password = '123456'
}

async function submit() {
  if (!/^1[3-9]\d{9}$/.test(form.phone)) {
    errorMsg.value = '请填写正确的手机号'
    return
  }
  if (form.password.length < 6) {
    errorMsg.value = '密码至少 6 位'
    return
  }

  errorMsg.value = ''
  submitting.value = true
  try {
    const res = await $fetch<ApiResponse<User>>('/api/auth/login', {
      method: 'POST',
      body: { phone: form.phone, password: form.password }
    })
    userStore.setUser(res.data)
    // 普通用户没有后台权限，直接回前台，避免守卫来回跳
    await navigateTo(res.data.role === 'user' ? '/m' : redirectTo.value)
  } catch (e) {
    errorMsg.value = extractErrorMessage(e, '登录失败，请稍后重试')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="mx-auto flex max-w-md flex-col px-4 py-16">
    <h1 class="text-2xl font-bold">员工登录</h1>
    <p class="mt-2 text-sm text-muted">登录后可查看订单概览与订单明细。</p>

    <form class="mt-8 space-y-4" novalidate @submit.prevent="submit">
      <div>
        <label class="label" for="phone">手机号</label>
        <input id="phone" v-model="form.phone" class="field" type="tel" inputmode="numeric" maxlength="11" autocomplete="username">
      </div>
      <div>
        <label class="label" for="password">密码</label>
        <input id="password" v-model="form.password" class="field" type="password" autocomplete="current-password">
      </div>

      <p v-if="errorMsg" class="rounded-xl2 bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-300">
        {{ errorMsg }}
      </p>

      <button type="submit" class="btn-primary w-full py-3" :disabled="submitting">
        {{ submitting ? '登录中…' : '登录' }}
      </button>
    </form>

    <section class="mt-8 rounded-xl2 border border-line p-4 text-xs text-muted">
      <p class="font-medium text-ink">演示账号（密码均为 123456）</p>
      <ul class="mt-2 space-y-1">
        <li v-for="a in demoAccounts" :key="a.phone">
          <button type="button" class="font-mono text-brand-700 hover:underline" @click="fill(a.phone)">
            {{ a.phone }}
          </button>
          —— {{ a.role }}
        </li>
      </ul>
    </section>
  </div>
</template>
