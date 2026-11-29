<script setup lang="ts">
useSeoMeta({
  title: '叮叮房嫂 - 专业家政保洁服务平台',
  description: '叮叮房嫂提供日常保洁、深度收纳、家电清洗、开荒保洁四类上门服务，明码标价、认证房嫂持证上岗，支持在线预约。'
})

const steps = [
  { title: '在线预约', desc: '选择服务与上门时间，30 分钟内电话确认。' },
  { title: '房嫂上门', desc: '持证房嫂按约定时间到达，自带耗材。' },
  { title: '服务验收', desc: '按清单逐项验收，不满意当场返工。' },
  { title: '线上结算', desc: '验收后结算，支持开具发票。' }
]

const guarantees = [
  { title: '持证上岗', desc: '身份核验 + 健康证 + 岗前培训' },
  { title: '明码标价', desc: '按单次计费，不临时加价' },
  { title: '售后兜底', desc: '48 小时内问题免费返工' }
]
</script>

<template>
  <div>
    <section class="border-b border-line">
      <div class="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <p class="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
          认证房嫂 · 持证上岗
        </p>
        <h1 class="mt-5 text-3xl font-bold leading-tight sm:text-5xl">
          专业家政保洁，<br class="sm:hidden">随叫随到
        </h1>
        <p class="mt-4 max-w-xl text-muted">
          保洁、收纳、家电清洗、开荒保洁，四类服务明码标价；下单后 30 分钟内确认上门时间。
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <NuxtLink to="/m/booking" class="btn-primary">立即预约</NuxtLink>
          <NuxtLink to="/admin" class="btn-ghost">进入管理后台</NuxtLink>
        </div>

        <dl class="mt-12 grid gap-4 sm:grid-cols-3">
          <div v-for="g in guarantees" :key="g.title" class="rounded-xl2 border border-line p-4">
            <dt class="font-medium">{{ g.title }}</dt>
            <dd class="mt-1 text-sm text-muted">{{ g.desc }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section id="services" class="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
      <h2 class="text-2xl font-bold">服务项目</h2>
      <p class="mt-2 text-sm text-muted">按单次上门计费，耗材由房嫂自带。</p>

      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article v-for="s in SERVICE_CATALOG" :key="s.id" class="card flex flex-col">
          <h3 class="font-medium">{{ s.name }}</h3>
          <p class="mt-1 flex-1 text-sm text-muted">{{ s.desc }}</p>
          <p class="mt-4 text-xs text-muted">{{ s.duration }}</p>
          <p class="mt-1 text-lg font-semibold text-brand-700">
            {{ formatPrice(s.priceCents) }}
            <span class="text-xs font-normal text-muted">/ 次</span>
          </p>
        </article>
      </div>
    </section>

    <section id="process" class="border-y border-line bg-brand-50/40 dark:bg-white/[0.03]">
      <div class="mx-auto max-w-6xl px-4 py-16">
        <h2 class="text-2xl font-bold">服务流程</h2>
        <ol class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="(step, i) in steps" :key="step.title" class="card">
            <span class="font-mono text-xs text-brand-600">0{{ i + 1 }}</span>
            <h3 class="mt-2 font-medium">{{ step.title }}</h3>
            <p class="mt-1 text-sm text-muted">{{ step.desc }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section id="about" class="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
      <h2 class="text-2xl font-bold">关于叮叮房嫂</h2>
      <p class="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        叮叮房嫂由晋江市飞虹智科技企业管理有限公司运营，面向晋江及周边区域提供标准化家政保洁服务。
        所有上门人员均完成身份核验与岗前培训，服务过程按清单交付、按结果结算。
      </p>
      <NuxtLink to="/m" class="btn-ghost mt-6">在手机端查看</NuxtLink>
    </section>
  </div>
</template>
