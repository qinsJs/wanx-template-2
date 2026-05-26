import { getApiBaseUrl } from '@/service/config'

/**
 * 将 storage 相关 URL 转为当前前端页面可安全请求的地址。
 *
 * ## 为什么需要
 *
 * example 项目在 HTTP 模式下的典型开发配置：
 *
 * - 前端 dev server：`localhost:52610`（Vite）
 * - 后端 API server：`localhost:52611`
 * - `VITE_API_BASE_URL=/api`，由 Vite 将 `/api/*` 代理到后端
 *
 * 普通业务 API（登录、用户信息等）通过 http client 走 `/api` 相对路径，
 * 浏览器视为同源请求，没有问题。
 *
 * 但文件存储接口返回的 URL 不同：后端 storage driver 会拼出**带 host 的绝对地址**，例如：
 *
 * ```
 * http://127.0.0.1:52611/api/storage/objects/avatar/...
 * ```
 *
 * 若前端直接使用该绝对 URL：
 *
 * - **上传**（`fetch` PUT）：浏览器从 `:52610` 直连 `:52611`，绕过 Vite 代理，触发跨域（CORS）
 * - **展示**（`<img src>`）：同样跨域访问后端，可能加载失败或行为不一致
 *
 * 本函数在「API 走相对路径代理」时，去掉 host 只保留 pathname + search，
 * 使 storage 请求与业务 API 一样经 Vite 代理转发，避免跨域。
 *
 * ## 何时会原样返回
 *
 * - URL 为空，或非 `http(s)://` 开头（如 `blob:`、已是相对路径）
 * - `VITE_API_BASE_URL` 为绝对地址（如 `http://127.0.0.1:52611/api`），说明直连后端，无需转换
 * - URL 解析失败
 *
 * ## 使用场景
 *
 * - `upload-avatar.ts`：HTTP 模式上传前转换 `session.uploadUrl`
 * - `HomeView.vue`：展示头像前转换 `resource.url`
 *
 * local 模式不受影响：uploadUrl 为空，资源 URL 为 `blob:`，会在前置条件直接返回。
 */
export function resolveStorageRequestUrl(url: string): string {
  if (!url || !url.startsWith('http')) {
    return url
  }

  const apiBase = getApiBaseUrl()
  // 仅在前端通过相对路径（Vite proxy）访问 API 时才需要转换
  if (!apiBase.startsWith('/')) {
    return url
  }

  try {
    const parsed = new URL(url)
    return `${parsed.pathname}${parsed.search}`
  } catch {
    return url
  }
}
