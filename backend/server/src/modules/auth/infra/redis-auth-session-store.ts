import type { IAuthSession, IAuthSessionStore } from '@wanx/domain'
import type { AuthInfraRedis, AuthRedisKeys } from '#/modules/auth/infra/keys.js'

export class RedisAuthSessionStore implements IAuthSessionStore {
  constructor(
    private readonly redis: AuthInfraRedis,
    private readonly keys: AuthRedisKeys,
  ) {}

  async create(session: IAuthSession): Promise<void> {
    const ttl = Math.max(1, Math.ceil((session.expireAt - Date.now()) / 1000))
    await this.redis.set(this.keys.authSession(session.id), JSON.stringify(session), { EX: ttl })
  }

  async get(sessionId: string): Promise<IAuthSession | null> {
    const raw = await this.redis.get(this.keys.authSession(sessionId))
    return raw ? JSON.parse(raw) as IAuthSession : null
  }

  async delete(sessionId: string): Promise<void> {
    await this.redis.del(this.keys.authSession(sessionId))
  }

  async deleteAllByUserId(userId: string): Promise<void> {
    const pattern = this.keys.authSession('*')
    for await (const key of this.redis.scanIterator({ MATCH: pattern })) {
      const resolvedKey = Array.isArray(key) ? key[0] : key
      if (!resolvedKey) continue

      const raw = await this.redis.get(resolvedKey)
      if (!raw) continue

      const session = JSON.parse(raw) as IAuthSession
      if (session.userId === userId) {
        await this.redis.del(resolvedKey)
      }
    }
  }
}
