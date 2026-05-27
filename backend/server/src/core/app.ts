import { Hono } from 'hono'
import { createAppCorsMiddleware } from '#/core/cors.js'
import { handleAppError } from '#/error/handler.js'
import type { CreateAppOptions, ServerModule } from '#/core/types.js'

export interface App {
  hono: Hono
  modules: ServerModule[]
  dispose(): Promise<void>
}

export function createApp(modules: ServerModule[], options: CreateAppOptions = {}): App {
  const apiPrefix = options.apiPrefix ?? '/api'
  const hono = new Hono()
  const api = new Hono()

  const corsMiddleware = createAppCorsMiddleware({
    isProd: options.isProd ?? true,
    extraOrigins: options.cors?.extraOrigins,
  })

  if (corsMiddleware) {
    hono.use('*', corsMiddleware)
  }

  api.onError((error, c) => handleAppError(error, c))

  for (const mod of modules) {
    mod.mount(api)
  }

  hono.get('/', (c) => c.text(`${options.appName ?? 'server'} api`))
  hono.route(apiPrefix, api)

  return {
    hono,
    modules,
    async dispose() {
      for (const mod of modules) {
        await mod.dispose?.()
      }
    },
  }
}

export async function bootstrapApp(modules: ServerModule[], options?: CreateAppOptions): Promise<App> {
  for (const mod of modules) {
    await mod.setup()
  }

  return createApp(modules, options)
}
