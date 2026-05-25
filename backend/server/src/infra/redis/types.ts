import type { RedisClient } from '#/infra/redis/client.js'

export interface RedisKeySpace {
  key(id: string): string
  match(pattern?: string): string
  keysMatching(redis: RedisClient, pattern?: string): AsyncIterable<string>
}

export interface RedisStringStore {
  key(id: string): string
  match(pattern?: string): string
  keysMatching(pattern?: string): AsyncIterable<string>
  set(id: string, value: string, ttlSeconds: number): Promise<void>
  get(id: string): Promise<string | null>
  del(id: string): Promise<void>
  setByKey(key: string, value: string, ttlSeconds: number): Promise<void>
  getByKey(key: string): Promise<string | null>
  delByKey(key: string): Promise<void>
}

export interface RedisJsonStore {
  key(id: string): string
  match(pattern?: string): string
  keysMatching(pattern?: string): AsyncIterable<string>
  set<T>(id: string, value: T, ttlSeconds: number): Promise<void>
  get<T>(id: string): Promise<T | null>
  del(id: string): Promise<void>
  setByKey<T>(key: string, value: T, ttlSeconds: number): Promise<void>
  getByKey<T>(key: string): Promise<T | null>
  delByKey(key: string): Promise<void>
}
