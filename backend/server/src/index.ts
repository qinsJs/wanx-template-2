import { serve } from '@hono/node-server'
import { bootstrapApp } from '#/core/app.js'
import { config } from '#/config/index.js'
import { createDatabaseRuntime } from '#/infra/database/index.js'
import { connectRedis, disconnectRedis } from '#/infra/redis/index.js'
import { createAuthModule } from '#/modules/auth/index.js'
import { RedisAuthSessionStore } from '#/modules/auth/infra/redis-auth-session-store.js'
import { createCaptchaModule } from '#/modules/captcha/index.js'
import { createFileResourceModule } from '#/modules/file-resource/index.js'
import { createUserModule } from '#/modules/user/index.js'

const database = await createDatabaseRuntime()
const { repos, authUserUnitOfWork } = database
const redis = await connectRedis()

const authSessionStore = new RedisAuthSessionStore(redis, config.app.name)

const captchaModule = createCaptchaModule({
  redis,
  redisKeyPrefix: config.app.name,
  ...config.captcha,
})
const userModule = createUserModule(repos)
const fileResourceModule = createFileResourceModule({
  redis,
  redisKeyPrefix: config.app.name,
  repos,
  authSessionStore,
  fileResource: config.fileResource,
})
const authModule = createAuthModule({
  redis,
  authRepo: repos.authUserRepo,
  authUserUnitOfWork,
  captchaModule,
  redisKeyPrefix: config.app.name,
  sessionTtlSeconds: config.auth.sessionTtlSeconds,
  sessionStore: authSessionStore,
})

userModule.bindAuth(authModule)

const app = await bootstrapApp([captchaModule, userModule, fileResourceModule, authModule], {
  apiPrefix: config.server.apiPrefix,
  appName: config.app.name,
  isProd: config.isProd,
  cors: config.server.corsExtraOrigins.length
    ? { extraOrigins: config.server.corsExtraOrigins }
    : undefined,
})

serve({
  fetch: app.hono.fetch,
  port: config.server.port,
}, (info) => {
  console.log(`Server is running on http://127.0.0.1:${info.port}`)
  console.log(`API prefix: ${config.server.apiPrefix}`)
  console.log(`Database driver: ${config.database.driver}`)
  console.log(`Environment: ${config.isProd ? 'production' : 'development'}`)
})

process.on('SIGINT', async () => {
  await app.dispose()
  await database.dispose()
  await disconnectRedis()
  process.exit(0)
})
