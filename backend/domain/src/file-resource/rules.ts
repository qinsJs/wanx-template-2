import { DomainError } from '../error.js'
import type {
  FileResourceScene,
  FileResourceType,
} from './vocabulary.js'
import type { IUploadSessionModel } from './repository.js'


/** 校验场景与文件类型是否兼容。 */
export function assertSceneTypeCompatible(
  scene: FileResourceScene,
  type: FileResourceType,
): void {
  if (scene === 'avatar' && type !== 'image') {
    throw new DomainError('AVATAR_MUST_BE_IMAGE', '头像场景仅支持图片类型')
  }
}

/** 校验上传会话是否仍可完成。 */
export function assertUploadSessionCompletable(
  session: IUploadSessionModel,
  now = Date.now(),
): void {
  if (session.status !== 'pending') {
    throw new DomainError('UPLOAD_SESSION_NOT_PENDING', '上传会话已结束')
  }

  if (session.expireAt <= now) {
    throw new DomainError('UPLOAD_SESSION_EXPIRED', '上传会话已过期')
  }
}

/** 根据 MIME 推断文件业务类型。 */
export function resolveFileResourceType(mimeType: string): FileResourceType {
  if (mimeType.startsWith('image/')) return 'image'
  if (mimeType.startsWith('video/')) return 'video'

  if (mimeType.includes('pdf')) return 'pdf'
  if (mimeType.includes('presentation') || mimeType.includes('powerpoint')) return 'ppt'
  if (mimeType.includes('word')) return 'doc'
  if (mimeType.includes('sheet') || mimeType.includes('excel')) return 'xls'

  throw new DomainError('UNSUPPORTED_MIME_TYPE', `不支持的文件类型: ${mimeType}`)
}
