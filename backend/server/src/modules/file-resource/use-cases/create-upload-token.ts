import type { createUploadToken } from 'contracts'
import {
  assertSceneTypeCompatible,
  buildObjectKey,
  resolveFileResourceType,
  resolveVisibilityForScene,
  UPLOAD_SESSION_ID_HEADER,
} from '@wanx/domain'
import { appError } from '#/error/factory.js'
import type { FileResourceModuleDeps } from '#/modules/file-resource/types.js'

export function createCreateUploadToken(deps: FileResourceModuleDeps): createUploadToken {
  return async (params) => {
    if (params.size > deps.maxUploadSize) {
      throw appError.fileResource.fileTooLarge()
    }

    const type = resolveFileResourceType(params.mimeType)
    assertSceneTypeCompatible(params.scene, type)

    if (params.checksum) {
      const existing = await deps.fileResourceRepo.findByChecksum(params.checksum)
      if (existing && existing.status === 'completed') {
        throw appError.conflict('文件已存在')
      }
    }

    const uploadId = crypto.randomUUID()
    const objectKey = buildObjectKey(params.scene, params.filename)
    const visibility = resolveVisibilityForScene(params.scene)
    const now = Date.now()
    const expireAt = now + deps.uploadSessionTtlSeconds * 1000

    const token = await deps.storageDriver.createUploadToken({
      scene: params.scene,
      objectKey,
      mimeType: params.mimeType,
      size: params.size,
    })

    await deps.uploadSessionStore.save({
      id: uploadId,
      status: 'pending',
      scene: params.scene,
      visibility,
      provider: token.provider,
      objectKey,
      originalName: params.filename,
      mimeType: params.mimeType,
      size: params.size,
      type,
      checksum: params.checksum,
      expireAt,
      createdAt: now,
    })

    return {
      uploadId,
      method: token.method,
      uploadUrl: token.uploadUrl,
      objectKey,
      headers: {
        ...token.headers,
        [UPLOAD_SESSION_ID_HEADER]: uploadId,
      },
      fields: token.formData,
      expiresAt: new Date(expireAt).toISOString(),
    }
  }
}
