<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <header class="sticky top-0 z-20 border-b border-line bg-surface/90 backdrop-blur">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <NuxtLink to="/" class="flex items-center gap-2 font-bold text-brand-600">
          <span class="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-sm text-white">叮</span>
          叮叮房嫂
        </NuxtLink>

        <nav class="hidden items-center gap-1 text-sm md:flex">
          <a href="/#services" class="rounded-lg px-3 py-2 hover:bg-brand-50 dark:hover:bg-white/5">服务项目</a>
          <a href="/#process" class="rounded-lg px-3 py-2 hover:bg-brand-50 dark:hover:bg-white/5">服务流程</a>
          <a href="/#about" class="rounded-lg px-3 py-2 hover:bg-brand-50 dark:hover:bg-white/5">关于我们</a>
        </nav>

        <div class="flex items-center gap-2">
          <ThemeToggle />
          <NuxtLink to="/m" class="btn-ghost hidden px-3 py-2 sm:inline-flex">手机版</NuxtLink>
          <NuxtLink to="/m/booking" class="btn-primary px-4 py-2">立即预约</NuxtLink>
        </div>
      </div>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="border-t border-line">
      <div class="mx-auto max-w-6xl px-4 py-8 text-xs text-muted">
        <p>晋江市飞虹智科技企业管理有限公司 · 飞扬企源研发中心 出品</p>
        <p class="mt-2">© {{ year }} 叮叮房嫂 · 本站为演示环境，订单数据存于内存，重启后重置。</p>
      </div>
    </footer>
  </div>
</template>
