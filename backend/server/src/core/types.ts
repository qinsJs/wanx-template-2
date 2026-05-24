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
}
