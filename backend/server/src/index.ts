import { serve } from '@hono/node-server'
import { bootstrapApp } from '#/core/app.js'
import { config } from '#/config/index.js'
import { createAuthModule } from '#/modules/auth/index.js'
import { createUserModule } from '#/modules/user/index.js'
import { createRepositoryFactory } from '#/infra/repository/index.js'

const repositoryFactory = createRepositoryFactory({
  driver: config.database.driver,
  sqliteFile: config.database.sqlite.file,
  databaseUrl: config.database.pg.url,
})

const userModule = createUserModule({ repos: repositoryFactory.repos })
const authModule = createAuthModule({
  repos: repositoryFactory.repos,
  userModule,
  redisKeyPrefix: config.name,
  sessionTtlSeconds: config.auth.sessionTtlSeconds,
  captcha: config.captcha,
})

userModule.bindAuth(authModule)

const app = await bootstrapApp([userModule, authModule], {
  apiPrefix: config.server.apiPrefix,
})

serve({
  fetch: app.hono.fetch,
  port: config.server.port,
}, (info) => {
  console.log(`Server is running on http://127.0.0.1:${info.port}`)
  console.log(`API prefix: ${config.server.apiPrefix}`)
})

process.on('SIGINT', async () => {
  await app.dispose()
  await repositoryFactory.dispose()
  process.exit(0)
})
