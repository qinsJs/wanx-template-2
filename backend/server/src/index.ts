import { serve } from '@hono/node-server'
import type { IAppRepositories } from '@wanx/domain'
import { createRepositories, createSqliteDatabaseContext, createAuthUserUnitOfWork } from 'drizzle-sqlite'
import { bootstrapApp } from '#/core/app.js'
import { config } from '#/config/index.js'
import { connectRedis, disconnectRedis } from '#/infra/redis/index.js'
import { createAuthModule } from '#/modules/auth/index.js'
import { RedisAuthSessionStore } from '#/modules/auth/infra/redis-auth-session-store.js'
import { createCaptchaModule } from '#/modules/captcha/index.js'
import { createFileResourceModule } from '#/modules/file-resource/index.js'
import { createUserModule } from '#/modules/user/index.js'

if (config.database.driver !== 'sqlite') {
  throw new Error(`Unsupported database driver: ${config.database.driver}`)
}

const database = createSqliteDatabaseContext(config.database.sqlite.file)
const repos: IAppRepositories = createRepositories(database.db)
const authUserUnitOfWork = createAuthUserUnitOfWork(database.db)
const redis = await connectRedis()

const authSessionStore = new RedisAuthSessionStore(redis, config.name)

const captchaModule = createCaptchaModule({
  redis,
  redisKeyPrefix: config.name,
  ...config.captcha,
})
const userModule = createUserModule(repos)
const fileResourceModule = createFileResourceModule({
  redis,
  redisKeyPrefix: config.name,
  repos,
  authSessionStore,
  fileResource: config.fileResource,
})
const authModule = createAuthModule({
  redis,
  authRepo: repos.authUserRepo,
  authUserUnitOfWork,
  captchaModule,
  redisKeyPrefix: config.name,
  sessionTtlSeconds: config.auth.sessionTtlSeconds,
  sessionStore: authSessionStore,
})

userModule.bindAuth(authModule)

const app = await bootstrapApp([captchaModule, userModule, fileResourceModule, authModule], {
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
  await disconnectRedis()
  process.exit(0)
})
