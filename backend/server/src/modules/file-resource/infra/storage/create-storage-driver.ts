import type { Hono } from 'hono'
import type { IAuthSessionStore, IFileResourceRepository, IStorageDriver, IUploadSessionStore } from '@wanx/domain'
import type { FileResourceDriver } from '#/config/index.js'
import {
  createAliOssStorageDriver,
  type AliOssStorageConfig,
} from '#/modules/file-resource/infra/storage/alioss-storage-driver.js'
import { createLocalStorageDriver, type LocalStoragePathOptions } from '#/modules/file-resource/infra/storage/local-storage-driver.js'
import { mountLocalStorageHttp } from '#/modules/file-resource/infra/storage/mount-local-storage-http.js'

export interface StorageRuntime {
  driver: IStorageDriver
  mount?: (api: Hono) => void
}

export interface StorageDriverFactoryOptions {
  driver: FileResourceDriver
  uploadTtlSeconds: number
  local: LocalStoragePathOptions & {
    localFileStorageBaseUrl: string
  }
  alioss: AliOssStorageConfig
  uploadSessionStore: IUploadSessionStore
  authSessionStore: IAuthSessionStore
  fileResourceRepo: IFileResourceRepository
}

export function createStorageRuntime(options: StorageDriverFactoryOptions): StorageRuntime {
  switch (options.driver) {
    case 'local': {
      const driver = createLocalStorageDriver({
        basePath: options.local.basePath,
        localFileStorageBaseUrl: options.local.localFileStorageBaseUrl,
        uploadTtlSeconds: options.uploadTtlSeconds,
        public: options.local.public,
        private: options.local.private,
      })

      const localPathOptions: LocalStoragePathOptions = {
        basePath: options.local.basePath,
        public: options.local.public,
        private: options.local.private,
      }

      return {
        driver,
        mount(api) {
          mountLocalStorageHttp({
            api,
            localPathOptions,
            storageDriver: driver,
            uploadSessionStore: options.uploadSessionStore,
            authSessionStore: options.authSessionStore,
            fileResourceRepo: options.fileResourceRepo,
          })
        },
      }
    }
    case 'alioss': {
      return {
        driver: createAliOssStorageDriver({
          ...options.alioss,
          uploadTtlSeconds: options.uploadTtlSeconds,
        }),
      }
    }
    default:
      throw new Error(`Unsupported file resource driver: ${options.driver satisfies never}`)
  }
}
