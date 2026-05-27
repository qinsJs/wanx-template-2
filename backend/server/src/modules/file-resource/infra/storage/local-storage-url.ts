import {
  buildPhysicalStoragePath,
  resolveUploadDirForObjectKey,
} from '#/modules/file-resource/infra/storage/storage-path.js'

/** 本地上传 API 相对路径（挂载在 apiPrefix 下）。 */
export const LOCAL_STORAGE_UPLOAD_HTTP_PATH = '/storage/objects'

/** 本地文件访问 fallback 相对路径（仅未配置 resourcePrefix 时挂载）。 */
export const LOCAL_STORAGE_FILES_HTTP_PATH = '/files'

export interface LocalStorageUrlContext {
  uploadDomain?: string
  resourcePrefix?: string
  serverPort: number
  apiPrefix: string
}

function trimSlashes(value: string, { trailing = true, leading = false } = {}): string {
  let result = value
  if (leading) {
    result = result.replace(/^\/+/, '')
  }
  if (trailing) {
    result = result.replace(/\/+$/, '')
  }
  return result
}

function normalizeApiPrefix(apiPrefix: string): string {
  const trimmed = apiPrefix.trim()
  if (!trimmed) return ''
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`
}

function resolveServerOrigin(ctx: Pick<LocalStorageUrlContext, 'uploadDomain' | 'serverPort'>): string {
  const domain = ctx.uploadDomain?.trim()
  if (domain) {
    return trimSlashes(domain, { trailing: true, leading: false })
  }
  return `http://127.0.0.1:${ctx.serverPort}`
}

export function usesExternalResourceAccess(resourcePrefix: string | undefined): boolean {
  return Boolean(resourcePrefix?.trim())
}

export function encodeStorageObjectKey(objectKey: string): string {
  return objectKey.split('/').map(encodeURIComponent).join('/')
}

function encodePhysicalPath(physicalPath: string): string {
  return physicalPath.split('/').map(encodeURIComponent).join('/')
}

/** 上传 URL：{origin}{apiPrefix}/storage/objects/{objectKey} */
export function buildUploadObjectUrl(
  ctx: LocalStorageUrlContext,
  objectKey: string,
): string {
  const origin = resolveServerOrigin(ctx)
  const apiPrefix = normalizeApiPrefix(ctx.apiPrefix)
  const encoded = encodeStorageObjectKey(objectKey)
  return `${origin}${apiPrefix}${LOCAL_STORAGE_UPLOAD_HTTP_PATH}/${encoded}`
}

/** 访问 URL：有 resourcePrefix 时走外部静态；否则走 Node fallback 路径。 */
export function buildAccessObjectUrl(
  ctx: LocalStorageUrlContext,
  uploadDir: string,
  objectKey: string,
): string {
  const physicalPath = buildPhysicalStoragePath(uploadDir, objectKey)
  const encodedPath = encodePhysicalPath(physicalPath)

  if (usesExternalResourceAccess(ctx.resourcePrefix)) {
    return `${trimSlashes(ctx.resourcePrefix!, { trailing: true })}/${encodedPath}`
  }

  const origin = resolveServerOrigin(ctx)
  const apiPrefix = normalizeApiPrefix(ctx.apiPrefix)
  return `${origin}${apiPrefix}${LOCAL_STORAGE_FILES_HTTP_PATH}/${encodedPath}`
}

export interface LocalStorageUrlDirs {
  public: { uploadDir: string }
  private: { uploadDir: string }
}

export function buildAccessObjectUrlForKey(
  ctx: LocalStorageUrlContext,
  dirs: LocalStorageUrlDirs,
  objectKey: string,
): string {
  const uploadDir = resolveUploadDirForObjectKey(
    objectKey,
    dirs.public.uploadDir,
    dirs.private.uploadDir,
  )
  return buildAccessObjectUrl(ctx, uploadDir, objectKey)
}
