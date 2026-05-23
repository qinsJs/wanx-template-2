import type { completeUpload } from 'contracts'
import { toFileResourceResult } from 'contracts/app/file-resource'
import { assertUploadSessionCompletable } from '@wanx/domain'
import type { FileResourceUseCaseDeps } from '#/use-cases/deps.js'

export function createCompleteUpload(deps: FileResourceUseCaseDeps): completeUpload {
  return async (params) => {
    const session = await deps.uploadSessionStore.get(params.uploadId)
    if (!session) {
      throw new Error('UPLOAD_SESSION_NOT_FOUND')
    }

    assertUploadSessionCompletable(session)

    if (session.objectKey !== params.objectKey) {
      throw new Error('OBJECT_KEY_MISMATCH')
    }

    const object = await deps.storageDriver.headObject(params.objectKey)
    if (!object) {
      throw new Error('OBJECT_NOT_UPLOADED')
    }

    const model = await deps.fileResourceRepo.create({
      type: params.type,
      objectKey: params.objectKey,
      visibility: session.visibility,
      scene: session.scene,
      provider: session.provider,
      status: 'completed',
      originalName: params.filename,
      mimeType: params.mimeType,
      size: params.size,
      checksum: params.checksum,
      etag: params.etag ?? object.etag,
    })

    await deps.uploadSessionStore.delete(params.uploadId)

    return toFileResourceResult(model, (objectKey) => deps.storageDriver.getObjectUrl(objectKey))
  }
}
