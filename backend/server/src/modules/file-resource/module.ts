import type { Hono } from 'hono'
import type { IAppRepositories, IAuthSessionStore } from '@wanx/domain'
import type { RedisClient } from '#/infra/redis/client.js'
import type { ServerModule } from '#/core/types.js'
import { createStorageRuntime } from '#/modules/file-resource/infra/storage/create-storage-driver.js'
import { RedisUploadSessionStore } from '#/modules/file-resource/infra/redis-upload-session-store.js'
import { registerFileResourceRoutes } from '#/modules/file-resource/routes.js'
import type { FileResourceModuleDeps } from '#/modules/file-resource/types.js'
import type { AliOssStorageConfig } from '#/modules/file-resource/infra/storage/alioss-storage-driver.js'
import type { LocalStoragePathOptions } from '#/modules/file-resource/infra/storage/local-storage-driver.js'
import { createFileResourceUseCases } from '#/modules/file-resource/use-cases/create-use-cases.js'

export interface FileResourceModuleOptions {
  redis: RedisClient
  redisKeyPrefix: string
  repos: IAppRepositories
  authSessionStore: IAuthSessionStore
  fileResource: {
    driver: 'local' | 'alioss'
    maxUploadSize: number
    uploadSessionTtlSeconds: number
    local: LocalStoragePathOptions & {
      localFileStorageBaseUrl: string
    }
    alioss: AliOssStorageConfig
  }
}

export class FileResourceModule implements ServerModule {
  readonly name = 'file-resource'

  private deps: FileResourceModuleDeps | null = null
  private mountStorageHttp: ((api: Hono) => void) | null = null

  constructor(private readonly options: FileResourceModuleOptions) {}

  async setup(): Promise<void> {
    const uploadSessionStore = new RedisUploadSessionStore(
      this.options.redis,
      this.options.redisKeyPrefix,
    )

    const storage = createStorageRuntime({
      driver: this.options.fileResource.driver,
      uploadTtlSeconds: this.options.fileResource.uploadSessionTtlSeconds,
      local: this.options.fileResource.local,
      alioss: this.options.fileResource.alioss,
      uploadSessionStore,
      authSessionStore: this.options.authSessionStore,
      fileResourceRepo: this.options.repos.fileResourceRepo,
    })

    this.deps = {
      fileResourceRepo: this.options.repos.fileResourceRepo,
      uploadSessionStore,
      storageDriver: storage.driver,
      maxUploadSize: this.options.fileResource.maxUploadSize,
      uploadSessionTtlSeconds: this.options.fileResource.uploadSessionTtlSeconds,
    }

    this.mountStorageHttp = storage.mount ?? null
  }

  mount(api: Hono): void {
    if (!this.deps) {
      throw new Error('FileResourceModule must call setup() before mount()')
    }

    registerFileResourceRoutes(api, createFileResourceUseCases(this.deps))
    this.mountStorageHttp?.(api)
  }

  async dispose(): Promise<void> {
    this.deps = null
    this.mountStorageHttp = null
  }
}

export function createFileResourceModule(options: FileResourceModuleOptions): FileResourceModule {
  return new FileResourceModule(options)
}
