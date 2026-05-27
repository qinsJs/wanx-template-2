import {
  FILE_RESOURCE_SCENES,
  type FileResourceScene,
  resolveVisibilityForScene,
} from '@wanx/domain'

function parseSceneFromObjectKey(objectKey: string): FileResourceScene {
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
