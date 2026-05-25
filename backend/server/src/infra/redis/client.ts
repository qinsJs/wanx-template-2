import { createClient } from 'redis'
import { config } from '#/config/index.js'

export type RedisClient = ReturnType<typeof createClient>

let client: RedisClient | null = null

export function getRedisClient(): RedisClient {
  if (client) return client

  client = config.redis.url
    ? createClient({ url: config.redis.url })
    : createClient({
      socket: config.redis.socket,
      username: config.redis.username,
      password: config.redis.password,
      database: config.redis.database,
    })

  client.on('error', (error) => {
    console.error('redis error >', error)
  })

  return client
}

export async function connectRedis(): Promise<RedisClient> {
  const redis = getRedisClient()
  if (!redis.isOpen) {
    await redis.connect()
  }
  return redis
}

export async function disconnectRedis(): Promise<void> {
  if (client?.isOpen) {
    await client.quit()
  }
  client = null
}
