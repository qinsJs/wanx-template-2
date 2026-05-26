import type { IUploadSessionModel, IUploadSessionStore } from '@wanx/domain'
import type { RedisClient } from '#/infra/redis/client.js'
import { createRedisJsonStore, type RedisJsonStore } from '#/infra/redis/index.js'

export class RedisUploadSessionStore implements IUploadSessionStore {
  private readonly json: RedisJsonStore

  constructor(redis: RedisClient, prefix: string) {
    this.json = createRedisJsonStore(redis, prefix, 'file-resource', 'upload-session')
  }

  async save(session: IUploadSessionModel): Promise<void> {
    const ttl = Math.max(1, Math.ceil((session.expireAt - Date.now()) / 1000))
    await this.json.set(session.id, session, ttl)
  }

  async get(id: string): Promise<IUploadSessionModel | null> {
    return this.json.get<IUploadSessionModel>(id)
  }

  async delete(id: string): Promise<void> {
    await this.json.del(id)
  }
}
