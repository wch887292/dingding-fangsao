// GET /api/health —— 健康检查端点，供探针与监控使用（不套业务信封，保持极简）
export default defineEventHandler(() => ({
  status: 'ok',
  service: 'dingding-fangsao',
  time: new Date().toISOString(),
  uptimeSeconds: Math.round(process.uptime())
}))
