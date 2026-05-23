import type { createUploadToken } from 'contracts'
import {
  assertSceneTypeCompatible,
  resolveFileResourceType,
} from '@wanx/domain'
import type { FileResourceUseCaseDeps } from '#/use-cases/deps.js'

function buildObjectKey(scene: string, filename: string): string {
  const safeName = filename.replace(/[^\w.-]+/g, '_')
  return `${scene}/${crypto.randomUUID()}/${safeName}`
}

export function createCreateUploadToken(deps: FileResourceUseCaseDeps): createUploadToken {
  return async (params) => {
    const type = resolveFileResourceType(params.mimeType)
    assertSceneTypeCompatible(params.scene, type)

    // checksum 命中已有文件时，后续可改为返回已有资源或短路上传。
    if (params.checksum && deps.fileResourceRepo.findByChecksum) {
      const existing = await deps.fileResourceRepo.findByChecksum(params.checksum)
      if (existing) {
        throw new Error('FILE_ALREADY_EXISTS')
      }
    }

    const objectKey = buildObjectKey(params.scene, params.filename)
    const token = await deps.storageDriver.createUploadToken({
      objectKey,
      mimeType: params.mimeType,
      size: params.size,
      expireSeconds: deps.uploadSessionTtlSeconds,
    })

    const now = Date.now()
    const uploadId = crypto.randomUUID()

    await deps.uploadSessionStore.save({
      id: uploadId,
      status: 'pending',
      scene: params.scene,
      visibility: params.scene === 'avatar' ? 'public' : 'private',
      provider: token.provider,
      objectKey,
      originalName: params.filename,
      mimeType: params.mimeType,
      size: params.size,
      type,
      checksum: params.checksum,
      expireAt: token.expireAt,
      createdAt: now,
    })

    return {
      uploadId,
      method: token.method,
      uploadUrl: token.uploadUrl,
      objectKey,
      headers: token.headers,
      fields: token.formData,
      expiresAt: new Date(token.expireAt).toISOString(),
    }
  }
}
