import { serve } from '@hono/node-server'
import type { IAppRepositories } from '@wanx/domain'
import { createRepositories, createSqliteDatabaseContext } from 'drizzle-sqlite'
import { bootstrapApp } from '#/core/app.js'
import { config } from '#/config/index.js'
import { createAuthModule } from '#/modules/auth/index.js'
import { createUserModule } from '#/modules/user/index.js'

if (config.database.driver !== 'sqlite') {
  throw new Error(`Unsupported database driver: ${config.database.driver}`)
}

const database = createSqliteDatabaseContext(config.database.sqlite.file)
const repos: IAppRepositories = createRepositories(database.db)

const userModule = createUserModule(repos)
const authModule = createAuthModule({
  authRepo: repos.authUserRepo,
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
  database.dispose()
  process.exit(0)
})
