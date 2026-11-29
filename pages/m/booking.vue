<script setup lang="ts">
import type { ApiResponse } from '~/types/api'
import type { Order } from '~/types/orderSchema'

definePageMeta({ layout: 'blank' })

useSeoMeta({
  title: '在线预约 · 叮叮房嫂',
  description: '填写联系人、手机号与服务地址，即可预约叮叮房嫂上门保洁服务。'
})

const form = reactive({
  serviceName: SERVICE_CATALOG[0]?.name ?? '',
  contactName: '',
  contactPhone: '',
  address: '',
  scheduledDate: '',
  scheduledTime: '09:00',
  remark: ''
})

const submitting = ref(false)
const errorMsg = ref('')
const created = ref<Order | null>(null)

const selected = computed(() => SERVICE_CATALOG.find((s) => s.name === form.serviceName))

function validate(): string {
  if (!form.contactName.trim()) return '请填写联系人'
  if (!/^1[3-9]\d{9}$/.test(form.contactPhone)) return '请填写正确的手机号'
  if (form.address.trim().length < 5) return '请填写详细服务地址（至少 5 个字）'
  if (form.remark.length > 200) return '备注请控制在 200 字以内'
  return ''
}

async function submit() {
  errorMsg.value = validate()
  if (errorMsg.value) return

  submitting.value = true
  try {
    const scheduledAt =
      form.scheduledDate ? new Date(`${form.scheduledDate}T${form.scheduledTime}:00+08:00`).toISOString() : undefined

    const res = await $fetch<ApiResponse<Order>>('/api/v1/orders', {
      method: 'POST',
      body: {
        serviceName: form.serviceName,
        contactName: form.contactName.trim(),
        contactPhone: form.contactPhone,
        address: form.address.trim(),
        scheduledAt,
        remark: form.remark.trim() || undefined
      }
    })

    created.value = res.data
  } catch (e) {
    errorMsg.value = extractErrorMessage(e, '提交失败，请稍后重试')
  } finally {
    submitting.value = false
  }
}

function reset() {
  created.value = null
  errorMsg.value = ''
  form.contactName = ''
  form.contactPhone = ''
  form.address = ''
  form.remark = ''
  form.scheduledDate = ''
}
</script>

<template>
  <div class="mx-auto max-w-md px-4 pb-12">
    <header class="flex items-center justify-between py-3">
      <NuxtLink to="/m" class="text-sm text-muted hover:text-brand-600">← 返回</NuxtLink>
      <span class="font-bold text-brand-600">在线预约</span>
      <ThemeToggle />
    </header>

    <div v-if="created" class="card mt-6 text-center">
      <p class="font-medium text-brand-700">预约已提交</p>
      <p class="mt-2 font-mono text-xs text-muted">单号 #{{ created.id.slice(0, 8) }}</p>
      <p class="mt-3 text-sm">
        {{ created.serviceName }} · <span class="font-semibold">{{ formatPrice(created.amountCents) }}</span>
      </p>
      <p class="mt-2 text-xs text-muted">房嫂将在 30 分钟内电话确认上门时间，请保持手机畅通。</p>
      <div class="mt-6 flex justify-center gap-3">
        <NuxtLink to="/m" class="btn-ghost">返回首页</NuxtLink>
        <button type="button" class="btn-primary" @click="reset">再约一单</button>
      </div>
    </div>

    <form v-else class="mt-2 space-y-4" novalidate @submit.prevent="submit">
      <div>
        <label class="label" for="service">服务项目</label>
        <select id="service" v-model="form.serviceName" class="field">
          <option v-for="s in SERVICE_CATALOG" :key="s.id" :value="s.name">
            {{ s.name }} · {{ formatPrice(s.priceCents) }}
          </option>
        </select>
        <p v-if="selected" class="mt-1 text-xs text-muted">{{ selected.desc }}（{{ selected.duration }}）</p>
      </div>

      <div>
        <label class="label" for="name">联系人</label>
        <input id="name" v-model="form.contactName" class="field" maxlength="20" placeholder="怎么称呼您" autocomplete="name">
      </div>

      <div>
        <label class="label" for="phone">手机号</label>
        <input
          id="phone"
          v-model="form.contactPhone"
          class="field"
          type="tel"
          inputmode="numeric"
          maxlength="11"
          placeholder="用于上门前联系"
          autocomplete="tel"
        >
      </div>

      <div>
        <label class="label" for="address">服务地址</label>
        <textarea id="address" v-model="form.address" class="field" rows="2" maxlength="120" placeholder="小区 + 楼栋 + 门牌号" />
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="label" for="date">期望日期（选填）</label>
          <input id="date" v-model="form.scheduledDate" class="field" type="date">
        </div>
        <div>
          <label class="label" for="time">期望时间</label>
          <input id="time" v-model="form.scheduledTime" class="field" type="time">
        </div>
      </div>

      <div>
        <label class="label" for="remark">备注（选填）</label>
        <textarea id="remark" v-model="form.remark" class="field" rows="2" maxlength="200" placeholder="如：家里有宠物、需带梯子" />
      </div>

      <p v-if="errorMsg" class="rounded-xl2 bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-300">
        {{ errorMsg }}
      </p>

      <button type="submit" class="btn-primary w-full py-3" :disabled="submitting">
        {{ submitting ? '提交中…' : '提交预约' }}
      </button>
      <p class="text-center text-xs text-muted">提交即表示同意我们为上门服务联系您，信息不用于其他用途。</p>
    </form>
  </div>
</template>
