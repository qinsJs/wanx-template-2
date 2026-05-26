import { cors } from 'hono/cors'
import { UPLOAD_SESSION_ID_HEADER } from '@wanx/domain'

export interface AppCorsOptions {
  isProd: boolean
  /** 生产环境额外允许的 origin（逗号分隔配置解析结果） */
  extraOrigins?: string[]
}

const CORS_ALLOW_HEADERS = ['Content-Type', 'Authorization', UPLOAD_SESSION_ID_HEADER]
const CORS_ALLOW_METHODS = ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']

/** 开发环境：放行 localhost / 127.0.0.1 / 内网 IP（含 192.168、10.x、172.16-31.x） */
export function isAllowedDevOrigin(origin: string): boolean {
  try {
    const { hostname } = new URL(origin)

    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]') {
      return true
    }

    if (/^192\.168\.\d{1,3}\.\d{1,3}$/.test(hostname)) {
      return true
    }

    if (/^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname)) {
      return true
    }

    if (/^172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}$/.test(hostname)) {
      return true
    }

    return false
  } catch {
    return false
  }
}

export function createAppCorsMiddleware(options: AppCorsOptions) {
  const extraOrigins = options.extraOrigins ?? []

  if (options.isProd) {
    if (!extraOrigins.length) {
      return null
    }

    return cors({
      origin: (origin) => {
        if (!origin) {
          return extraOrigins[0] ?? null
        }
        return extraOrigins.includes(origin) ? origin : null
      },
      allowHeaders: CORS_ALLOW_HEADERS,
      allowMethods: CORS_ALLOW_METHODS,
    })
  }

  return cors({
    origin: (origin) => {
      if (!origin) {
        return '*'
      }

      if (isAllowedDevOrigin(origin) || extraOrigins.includes(origin)) {
        return origin
      }

      return null
    },
    allowHeaders: CORS_ALLOW_HEADERS,
    allowMethods: CORS_ALLOW_METHODS,
  })
}
