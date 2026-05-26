import { DomainError } from '../error.js'
import type {
  FileResourceScene,
  FileResourceType,
  FileResourceVisibility,
} from './vocabulary.js'

/** 校验场景与文件类型是否兼容。 */
export function assertSceneTypeCompatible(
  scene: FileResourceScene,
  type: FileResourceType,
): void {
  if (scene === 'avatar' && type !== 'image') {
    throw new DomainError('AVATAR_MUST_BE_IMAGE', '头像场景仅支持图片类型')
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

/** 根据场景推断默认访问策略。 */
export function resolveVisibilityForScene(scene: FileResourceScene): FileResourceVisibility {
  // return scene === 'attachment' ? 'private' : 'public'

  switch (scene) {
    case 'avatar':
      return 'public'
    default:
      return 'private'
  }
}

/** 生成存储 objectKey（不含 bucket / 根目录前缀）。 */
export function buildObjectKey(scene: FileResourceScene, filename: string): string {
  const ext = filename.includes('.') ? filename.slice(filename.lastIndexOf('.')) : ''
  const date = new Date().toISOString().slice(0, 10)
  return `${scene}/${date}/${crypto.randomUUID()}${ext}`
}
