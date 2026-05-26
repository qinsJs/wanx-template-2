import { MAX_AVATAR_UPLOAD_SIZE, UPLOAD_SESSION_ID_HEADER, type IFileResourceResult } from 'contracts'
import { ToastError } from '@wanx/web/error'
import { getServiceMode, type AppService } from '@/service'
import { stageLocalUploadBlob } from '@/service/local/memory'

export function assertAvatarFile(file: File | null): asserts file is File {
  if (!file) {
    return
  }

  if (!file.type.startsWith('image/')) {
    throw new ToastError('头像仅支持图片格式')
  }

  if (file.size > MAX_AVATAR_UPLOAD_SIZE) {
    const mb = MAX_AVATAR_UPLOAD_SIZE / 1024 / 1024
    throw new ToastError('头像不能超过' + mb + 'MB')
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
    if (!session.uploadUrl) {
      throw new ToastError('上传地址无效')
    }

    const headers: Record<string, string> = {
      ...(session.headers ?? {}),
      [UPLOAD_SESSION_ID_HEADER]: session.uploadId,
      'Content-Type': file.type,
    }

    try {
      const response = await fetch(session.uploadUrl, {
        method: session.method,
        headers,
        body: file,
      })

      if (!response.ok) {
        throw new ToastError(`头像上传失败 (${response.status})`)
      }
    } catch (error) {
      if (error instanceof ToastError) {
        throw error
      }
      throw new ToastError('头像上传失败，请确认 backend 已启动')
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
