import type { IAuthSession, IAuthSessionStore } from '@wanx/domain'
import type { RedisClient } from '#/infra/redis/client.js'
import { createRedisJsonStore, type RedisJsonStore } from '#/infra/redis/index.js'

export class RedisAuthSessionStore implements IAuthSessionStore {
  private readonly json: RedisJsonStore

  constructor(redis: RedisClient, prefix: string) {
    this.json = createRedisJsonStore(redis, prefix, 'auth', 'session')
  }

  async create(session: IAuthSession): Promise<void> {
    const ttl = Math.max(1, Math.ceil((session.expireAt - Date.now()) / 1000))
    await this.json.set(session.id, session, ttl)
  }

  async get(sessionId: string): Promise<IAuthSession | null> {
    return this.json.get<IAuthSession>(sessionId)
  }

  async delete(sessionId: string): Promise<void> {
    await this.json.del(sessionId)
  }

  async deleteAllByUserId(userId: string): Promise<void> {
    for await (const key of this.json.keysMatching('*')) {
      const session = await this.json.getByKey<IAuthSession>(key)
      if (session?.userId === userId) {
        await this.json.delByKey(key)
      }
    }
  }
}
