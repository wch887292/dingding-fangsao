# 叮叮房嫂

家政保洁服务平台演示项目：官网落地页 + 手机端 H5 预约 + 员工后台（订单概览 / 订单管理）+ REST 接口。

- 运营主体：晋江市飞虹智科技企业管理有限公司 · 飞扬企源研发中心
- 技术栈：Nuxt 3.21（SSR）+ Vue 3.5 + Pinia 4 + Zod 3 + TailwindCSS 3 + Nitro

## 快速开始

```bash
pnpm install          # 安装依赖（postinstall 会执行 nuxt prepare 生成 .nuxt 类型）
cp .env.example .env  # 填写 NUXT_AUTH_SECRET
pnpm dev              # http://localhost:3000
```

其他命令：

```bash
pnpm typecheck   # vue-tsc 类型检查
pnpm build       # 生产构建
pnpm preview     # 预览构建产物
```

## 演示账号

密码统一为 `123456`，仅用于本地联调（生产必须改数据库 + 哈希校验）。

| 手机号 | 角色 | 可访问 |
| --- | --- | --- |
| 13800000001 | 管理员 | 后台全部页面 |
| 13800000002 | 运营 | 后台全部页面 |
| 13800000003 | 财务 | 后台全部页面 |
| 13900000000 | 普通用户 | 仅前台，进后台会被守卫送回 `/m` |

## 页面路由

| 路径 | 说明 | 布局 |
| --- | --- | --- |
| `/` | 官网落地页：服务项目、流程、公司信息 | default |
| `/m` | 手机端首页 | blank |
| `/m/booking` | 在线预约表单（游客可用） | blank |
| `/login` | 员工登录 | default |
| `/admin` | 订单概览（统计 + 最近订单） | admin + auth 守卫 |
| `/admin/orders` | 订单管理（状态筛选 + 分页） | admin + auth 守卫 |

## 接口

统一成功信封：`{ code: 0, message, data }`；失败用 HTTP 状态码 + `statusMessage`（400 参数 / 401 未登录 / 403 无权限 / 404 不存在）。

| 方法 | 路径 | 权限 | 说明 |
| --- | --- | --- | --- |
| GET | `/api/health` | 公开 | 健康检查 |
| POST | `/api/auth/login` | 公开 | 登录，写入 HttpOnly 会话 Cookie |
| GET | `/api/auth/me` | 登录 | 恢复登录态 |
| POST | `/api/auth/logout` | 登录 | 退出 |
| GET | `/api/v1/orders` | 员工 | 订单列表：`page` / `pageSize`(≤100) / `status` |
| GET | `/api/v1/orders/stats` | 员工 | 概览统计 |
| GET | `/api/v1/orders/:id` | 员工 | 订单详情 |
| POST | `/api/v1/orders` | 公开 | 预约下单（金额由服务端按目录计算） |

## 目录结构

```
app.vue / error.vue          应用入口与全局错误页
assets/css/main.css          Tailwind 入口 + 语义色 CSS 变量（深色模式）
layouts/                     default / admin / blank 三套布局
middleware/auth.ts           后台守卫：未登录跳登录页，非员工回前台
components/                  OrderCard / StatusBadge / ThemeToggle
pages/                       页面路由
stores/                      Pinia：订单、当前用户
types/                       Zod schema 与类型（订单为单一真源）
utils/                       金额/时间格式化、状态文案、服务目录、错误提取
server/api/                  Nitro 接口
server/utils/                会话签名、内存订单仓储、种子数据、响应信封
```

## 数据说明

订单存在服务端内存（`server/utils/orderStore.ts`），重启进程即重置为种子数据。换成数据库只需替换该文件的 `listOrders` / `findOrderById` / `orderStats` / `createOrder` 四个函数，接口层与前端不用改。

## 已知限制

- 演示账号明文密码、内存会话，不可直接上生产。
- 未接入短信验证、支付、发票与真实派单。
- 订单列表一次最多 100 条，超出需按状态或分页取。

## 变更记录

### 2026-11-29 复盘修复

- 补齐工程骨架：`package.json`、`nuxt.config.ts`、`tsconfig.json`、`app.vue`、Tailwind 配置与入口样式；此前仓库缺这些文件，`pnpm dev` 无法启动。
- 补齐被页面引用但不存在的资源：`layouts/admin.vue`、`layouts/blank.vue`、`middleware/auth.ts`、`OrderCard`、`ThemeToggle`（原状会直接抛 Invalid layout / Invalid middleware）。
- 修复后台订单永远为空：接口是 `{code,message,data:{list}}` 信封，store 却按 `{list}` 解包；同时改 `useFetch` 为 `$fetch`，避免在 store action 中绑定组件实例。
- 修复订单详情参数校验：种子 ID 形如 `1111-1111-1111…` 并非标准 UUID，只是 Zod 3 的 `uuid()` 校验宽松才没暴露；升到 Zod 4 或收紧校验后会直接 400，已统一改为标准 UUID。
- 接口改用 `safeParse` + 明确 400，不再让 ZodError 冒成 500；列表与详情接口补上员工鉴权（原状可匿名读到客户手机与地址）。
- 时间格式化固定按 UTC+8 输出，种子时间改为常量基准，消除服务端/客户端渲染不一致与分页抖动。
- 合并重复类型：`types/order.ts` 与 `types/orderSchema.ts` 同时导出 `Order` 造成歧义，已统一到 schema 单一真源。
- `orderStatusLabel` 收窄为 `Record<OrderStatus, string>`，`isStaff` 与后端 `requireStaff` 共用 `isStaffRole`，修掉财务角色前后端口径不一致。
- 新增预约下单闭环：`POST /api/v1/orders` + `/m/booking`（原来"立即预约"按钮无任何响应）、概览统计接口、订单状态筛选与分页。
