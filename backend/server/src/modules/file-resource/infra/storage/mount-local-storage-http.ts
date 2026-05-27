import type { Hono } from 'hono'
import { Readable } from 'node:stream'
import {
  LOCAL_STORAGE_OBJECT_PATH,
  UPLOAD_SESSION_ID_HEADER,
  type IAuthSessionStore,
  type IFileResourceRepository,
  type IStorageDriver,
  type IUploadSessionStore,
} from '@wanx/domain'
import { appError } from '#/error/factory.js'
import { resolveRequestAuth } from '#/middleware/require-auth.js'
import { readLocalObject, type LocalStoragePathOptions } from '#/modules/file-resource/infra/storage/local-storage-driver.js'

export interface MountLocalStorageHttpOptions {
  api: Hono
  localPathOptions: LocalStoragePathOptions
  storageDriver: IStorageDriver
  uploadSessionStore: IUploadSessionStore
  authSessionStore: IAuthSessionStore
  fileResourceRepo: IFileResourceRepository
}

/** 本地存储的 HTTP 承载：响应 driver 返回的 uploadUrl / getObjectUrl，不属于 FileResourceAction。 */
export function mountLocalStorageHttp(options: MountLocalStorageHttpOptions): void {
  const { api, localPathOptions, storageDriver, uploadSessionStore, authSessionStore, fileResourceRepo } = options

  api.put(`${LOCAL_STORAGE_OBJECT_PATH}/:objectKey{.+}`, async (c) => {
    const objectKey = decodeURIComponent(c.req.param('objectKey'))
    const uploadId = c.req.header(UPLOAD_SESSION_ID_HEADER)
    if (!uploadId) {
      throw appError.badRequest(`缺少 ${UPLOAD_SESSION_ID_HEADER}`)
    }

    const session = await uploadSessionStore.get(uploadId)
    if (!session) {
      throw appError.fileResource.uploadSessionNotFound()
    }

    if (session.objectKey !== objectKey) {
      throw appError.fileResource.objectKeyMismatch()
    }

    if (Date.now() > session.expireAt) {
      throw appError.fileResource.uploadSessionExpired()
    }

    if (!c.req.raw.body) {
      throw appError.badRequest('缺少上传内容')
    }

    await storageDriver.putObject({
      objectKey,
      body: c.req.raw.body,
      mimeType: c.req.header('Content-Type') ?? session.mimeType,
      size: session.size,
    })

    return c.body(null, 204)
  })

  api.get(`${LOCAL_STORAGE_OBJECT_PATH}/:objectKey{.+}`, async (c) => {
    const objectKey = decodeURIComponent(c.req.param('objectKey'))
    const resource = await fileResourceRepo.findByObjectKey(objectKey)
    if (!resource || resource.status !== 'completed') {
      throw appError.notFound()
    }

    if (resource.visibility === 'private') {
      const auth = await resolveRequestAuth(authSessionStore, c.req.header('Authorization'))
      if (!auth) {
        throw appError.fileResource.accessDenied()
      }
    }

    const file = await readLocalObject(localPathOptions, objectKey)
    if (!file) {
      throw appError.notFound()
    }

    return c.body(Readable.toWeb(file.stream) as ReadableStream, 200, {
      'Content-Type': resource.mimeType,
    })
  })
}
