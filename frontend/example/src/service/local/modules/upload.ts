import {
  createFileResourceByBlob,
  createFileResourceUrl,
  fileResourceRepo,
} from 'frontend-repo'
import { ToastError } from '@wanx/web/error'
import type {
  ICompleteUploadParams,
  ICreateUploadSessionParams,
  ICreateUploadSessionResult,
  IFileResourceResult,
} from 'contracts'
import {
  deleteLocalUploadSession,
  getLocalUploadSession,
  saveLocalUploadSession,
  takeLocalUploadBlob,
} from '../memory'
import { createLocalId, UPLOAD_SESSION_TTL_MS } from './shared'

export async function createUploadToken(
  params: ICreateUploadSessionParams,
): Promise<ICreateUploadSessionResult> {
  const uploadId = createLocalId()
  const ext = params.filename.includes('.')
    ? params.filename.slice(params.filename.lastIndexOf('.'))
    : ''
  const objectKey = `avatar/local/${new Date().toISOString().slice(0, 10)}/${uploadId}${ext}`
  const expireAt = Date.now() + UPLOAD_SESSION_TTL_MS

  saveLocalUploadSession(uploadId, {
    objectKey,
    filename: params.filename,
    mimeType: params.mimeType,
    size: params.size,
  })

  return {
    uploadId,
    method: 'PUT',
    uploadUrl: '',
    objectKey,
    headers: {
      'Content-Type': params.mimeType,
    },
    expiresAt: new Date(expireAt).toISOString(),
  }
}

export async function completeUpload(params: ICompleteUploadParams): Promise<IFileResourceResult> {
  const session = getLocalUploadSession(params.uploadId)
  if (!session || session.objectKey !== params.objectKey) {
    throw new ToastError('上传会话不存在或已失效')
  }

  const blob = takeLocalUploadBlob(params.uploadId)
  if (!blob) {
    throw new ToastError('请先选择并上传头像文件')
  }

  const model = createFileResourceByBlob('image', blob, 'upload')
  await fileResourceRepo.save(model)
  deleteLocalUploadSession(params.uploadId)

  return {
    id: model.id,
    url: createFileResourceUrl(model),
    type: 'image',
    mimeType: params.mimeType,
    visibility: 'public',
    size: blob.size,
    objectKey: session.objectKey,
  }
}
