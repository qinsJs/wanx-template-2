import type { Hono } from 'hono'

/** 模块生命周期契约：setup → mount → dispose */
export interface ServerModule {
  readonly name: string
  setup(): Promise<void>
  mount(api: Hono): void
  dispose?(): Promise<void>
}

export interface CreateAppOptions {
  apiPrefix?: string
  appName?: string
  /** 默认 true（生产）；开发请设 IS_PROD=false */
  isProd?: boolean
  cors?: {
    /** 生产环境额外允许的 origin 白名单 */
    extraOrigins?: string[]
  }
}
