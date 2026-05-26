import type { IFileResourceResult } from 'contracts'
import { ToastError } from '@wanx/web/error'
import { resolveStorageRequestUrl } from '@/lib/resolve-storage-url'
import { getServiceMode, type AppService } from '@/service'
import { stageLocalUploadBlob } from '@/service/local/memory'

const MAX_AVATAR_SIZE = 5 * 1024 * 1024

export function assertAvatarFile(file: File | null): asserts file is File {
  if (!file) {
    return
  }

  if (!file.type.startsWith('image/')) {
    throw new ToastError('头像仅支持图片格式')
  }

  if (file.size > MAX_AVATAR_SIZE) {
    throw new ToastError('头像大小不能超过 5MB')
  }
}

export async function uploadAvatarFile(
  service: AppService,
  file: File,
): Promise<IFileResourceResult> {
  assertAvatarFile(file)

  const session = await service.createUploadToken({
    scene: 'avatar',
    filename: file.name,
    mimeType: file.type,
    size: file.size,
  })

  if (getServiceMode() === 'http') {
    const uploadUrl = resolveStorageRequestUrl(session.uploadUrl)
    if (!uploadUrl) {
      throw new ToastError('上传地址无效')
    }

    try {
      const response = await fetch(uploadUrl, {
        method: session.method,
        headers: session.headers,
        body: file,
      })

      if (!response.ok) {
        throw new ToastError('头像上传失败')
      }
    } catch (error) {
      if (error instanceof ToastError) {
        throw error
      }
      throw new ToastError('头像上传失败，请确认 backend 已启动且 vite proxy 可用')
    }
  } else {
    stageLocalUploadBlob(session.uploadId, file)
  }

  return service.completeUpload({
    uploadId: session.uploadId,
    objectKey: session.objectKey,
    type: 'image',
    filename: file.name,
    mimeType: file.type,
    size: file.size,
  })
}
