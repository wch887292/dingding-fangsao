<script setup lang="ts">
definePageMeta({ layout: 'blank' })

useSeoMeta({
  title: '叮叮房嫂 · 手机版',
  description: '叮叮房嫂手机端：一键预约认证房嫂上门，日常保洁、深度收纳、家电清洗、开荒保洁在线下单。'
})
</script>

<template>
  <div class="mx-auto max-w-md px-4 pb-10">
    <header class="flex items-center justify-between py-3">
      <NuxtLink to="/" class="flex items-center gap-2 font-bold text-brand-600">
        <span class="grid h-7 w-7 place-items-center rounded-lg bg-brand-600 text-xs text-white">叮</span>
        叮叮房嫂
      </NuxtLink>
      <ThemeToggle />
    </header>

    <section class="mt-4 text-center">
      <h1 class="text-2xl font-bold">家政服务，触手可及</h1>
      <p class="mt-2 text-sm text-muted">一键预约认证房嫂上门，30 分钟内确认时间。</p>
      <NuxtLink to="/m/booking" class="btn-primary mt-6 w-full py-3">立即预约</NuxtLink>
    </section>

    <section class="mt-8">
      <h2 class="text-sm font-medium text-muted">服务项目</h2>
      <ul class="mt-3 space-y-3">
        <li v-for="s in SERVICE_CATALOG" :key="s.id" class="card flex items-center justify-between gap-3">
          <div class="min-w-0">
            <p class="font-medium">{{ s.name }}</p>
            <p class="mt-0.5 truncate text-xs text-muted">{{ s.desc }} · {{ s.duration }}</p>
          </div>
          <p class="shrink-0 font-semibold text-brand-700">{{ formatPrice(s.priceCents) }}</p>
        </li>
      </ul>
    </section>

    <section class="mt-8 rounded-xl2 border border-line p-4 text-xs leading-relaxed text-muted">
      <p class="font-medium text-ink">服务说明</p>
      <p class="mt-2">· 上门前电话确认时间，改约请提前 2 小时告知。</p>
      <p>· 服务完成后按清单验收，48 小时内问题免费返工。</p>
      <p>· 演示环境提交的订单保存在服务端内存，重启后清空。</p>
    </section>
  </div>
</template>
