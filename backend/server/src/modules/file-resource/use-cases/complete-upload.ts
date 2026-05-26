import type { completeUpload } from 'contracts'
import { useUploadSessionBehavior } from '@wanx/domain'
import { appError } from '#/error/factory.js'
import type { FileResourceModuleDeps } from '#/modules/file-resource/types.js'
import { toFileResourceResult } from '#/modules/file-resource/use-cases/to-file-resource-result.js'

export function createCompleteUpload(deps: FileResourceModuleDeps): completeUpload {
  return async (params) => {
    const session = await deps.uploadSessionStore.get(params.uploadId)
    if (!session) {
      throw appError.fileResource.uploadSessionNotFound()
    }

    if (session.objectKey !== params.objectKey) {
      throw appError.fileResource.objectKeyMismatch()
    }

    if (Date.now() > session.expireAt) {
      throw appError.fileResource.uploadSessionExpired()
    }

    if (params.type !== session.type) {
      throw appError.badRequest('文件类型与上传会话不一致')
    }

    useUploadSessionBehavior(session).complete()

    const head = await deps.storageDriver.headObject(params.objectKey)
    if (!head || head.size <= 0) {
      throw appError.fileResource.uploadNotCompleted()
    }

    const resource = await deps.fileResourceRepo.create({
      type: params.type,
      objectKey: params.objectKey,
      visibility: session.visibility,
      scene: session.scene,
      provider: session.provider,
      status: 'completed',
      originalName: params.filename,
      mimeType: params.mimeType,
      size: head.size,
      checksum: params.checksum ?? session.checksum,
      etag: params.etag ?? head.etag,
    })

    await deps.uploadSessionStore.delete(params.uploadId)

    return toFileResourceResult(resource, deps.storageDriver)
  }
}
