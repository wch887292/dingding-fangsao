// Nuxt 配置：所有前端页面与 /server/api 接口共用同一进程
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss'],

  // Tailwind 由模块注入 main.css（含 @tailwind 指令），不要再放进 css 数组，否则样式会重复
  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.ts',
    viewer: false
  },

  typescript: {
    strict: true,
    // 构建阶段不做全量类型检查，交给 pnpm typecheck，避免拖慢 dev
    typeCheck: false
  },

  runtimeConfig: {
    // 仅服务端可见，生产必须用 NUXT_AUTH_SECRET 覆盖
    authSecret: 'dev-only-secret-change-me',
    apiBaseUrl: '',
    public: {
      siteName: '叮叮房嫂'
    }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      title: '叮叮房嫂 - 专业家政保洁服务平台',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: '叮叮房嫂提供日常保洁、深度收纳、家电清洗、开荒保洁等认证房嫂上门服务，支持在线预约与进度查询。'
        },
        { name: 'theme-color', content: '#009e8e' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },

  nitro: {
    compressPublicAssets: true
  }
})
