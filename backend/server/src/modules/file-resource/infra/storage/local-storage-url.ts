/**
 * 本地 storage 对外 URL 拼接（server 内部实现）。
 *
 * ## 两条 HTTP 路径，职责不同
 *
 * | 路径 | 方法 | 参数 | 用途 |
 * |------|------|------|------|
 * | `/storage/objects` | PUT | 逻辑 objectKey | 上传 API，校验上传会话 |
 * | `/storage/files`   | GET | 物理路径 `{uploadDir}/{objectKey}` | 仅 dev fallback 读盘 |
 *
 * 二者同属 `/storage/` 命名空间，但语义 deliberately 分离：
 * - **objects**：面向 API 的抽象资源标识（与 DB / domain 中 objectKey 一致）
 * - **files**：面向磁盘的物理路径（与 `./uploads/{uploadDir}/...` 一致）
 *
 * ## env 与 URL
 *
 * - `LOCAL_FILE_STORAGE_BASE_PATH`：落盘根目录，留空 → `./uploads`
 * - `LOCAL_FILE_STORAGE_UPLOAD_DOMAIN`：上传 URL 的域名，留空 → `http://127.0.0.1:{SERVER_PORT}`
 * - `LOCAL_FILE_STORAGE_RESOURCE_PREFIX`：访问 URL 前缀（openresty / nginx），留空 → Node 走 `/storage/files`
 *
 * 示例（apiPrefix=`/api`，无 env）：
 * - 上传：`http://127.0.0.1:52611/api/storage/objects/avatar/2026-05-26/uuid.jpg`
 * - 访问：`http://127.0.0.1:52611/api/storage/files/wanx-template-2/open/avatar/2026-05-26/uuid.jpg`
 */
import {
  buildPhysicalStoragePath,
  resolveUploadDirForObjectKey,
} from '#/modules/file-resource/infra/storage/storage-path.js'

/** 上传 API：PUT，路径参数为逻辑 objectKey。 */
export const LOCAL_STORAGE_UPLOAD_HTTP_PATH = '/storage/objects'

/** 读文件 fallback：GET，路径参数为物理路径；配置 resourcePrefix 时不挂载。 */
export const LOCAL_STORAGE_FILES_HTTP_PATH = '/storage/files'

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

/** 访问 URL：有 resourcePrefix 时走外部静态；否则 {origin}{apiPrefix}/storage/files/{uploadDir}/{objectKey} */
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
