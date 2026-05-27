import {
  FILE_RESOURCE_SCENES,
  type FileResourceScene,
  resolveVisibilityForScene,
} from '@wanx/domain'

export function parseSceneFromObjectKey(objectKey: string): FileResourceScene {
  const scene = objectKey.split('/')[0]
  if ((FILE_RESOURCE_SCENES as readonly string[]).includes(scene)) {
    return scene as FileResourceScene
  }
  throw new Error(`Unable to resolve storage scene from objectKey: ${objectKey}`)
}

/** 根据 objectKey 中的 scene 选择 public / private 物理目录前缀。 */
export function resolveUploadDirForObjectKey(
  objectKey: string,
  publicUploadDir: string,
  privateUploadDir: string,
): string {
  const scene = parseSceneFromObjectKey(objectKey)
  return resolveVisibilityForScene(scene) === 'public' ? publicUploadDir : privateUploadDir
}

/** 从访问 URL 中的物理路径还原逻辑 objectKey。 */
export function resolveObjectKeyFromPhysicalPath(
  physicalPath: string,
  publicUploadDir: string,
  privateUploadDir: string,
): string | null {
  const normalized = physicalPath.replace(/^\/+|\/+$/g, '')
  for (const uploadDir of [publicUploadDir, privateUploadDir]) {
    const prefix = `${uploadDir}/`
    if (normalized.startsWith(prefix)) {
      return normalized.slice(prefix.length)
    }
  }
  return null
}

/** 访问 URL / 磁盘相对路径中的 `{uploadDir}/{objectKey}` 段。 */
export function buildPhysicalStoragePath(uploadDir: string, objectKey: string): string {
  return `${uploadDir}/${objectKey}`
}
