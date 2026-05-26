import crypto from 'node:crypto'
import OSS from 'ali-oss'
import type {
  CreateUploadTokenParams,
  FileResourceScene,
  HeadObjectResult,
  IStorageDriver,
  PutObjectParams,
  PutObjectResult,
  UploadTokenResult,
} from '@wanx/domain'
import { FILE_RESOURCE_SCENES, resolveVisibilityForScene } from '@wanx/domain'

export interface AliOssBucketConfig {
  uploadDir: string
  bucket?: string
  endpoint?: string
  cdnDomain?: string
  cdnAuthKey?: string
}

export interface AliOssStorageConfig {
  /** 仅配置层使用，驱动实际读取 public/private.uploadDir */
  uploadPrefix?: string
  accessKeyId?: string
  accessKeySecret?: string
  public: AliOssBucketConfig
  private: AliOssBucketConfig
}

export interface AliOssStorageOptions extends AliOssStorageConfig {
  uploadTtlSeconds: number
}

function normalizeStoragePath(value: string): string {
  return value.replace(/^\/+|\/+$/g, '')
}

function buildFullObjectKey(uploadDir: string, objectKey: string): string {
  return `${normalizeStoragePath(uploadDir)}/${normalizeStoragePath(objectKey)}`
}

function parseSceneFromObjectKey(objectKey: string): FileResourceScene {
  const scene = objectKey.split('/')[0]
  if ((FILE_RESOURCE_SCENES as readonly string[]).includes(scene)) {
    return scene as FileResourceScene
  }
  throw new Error(`Unable to resolve storage scene from objectKey: ${objectKey}`)
}

function resolveBucketConfig(options: AliOssStorageOptions, scene: FileResourceScene) {
  return resolveVisibilityForScene(scene) === 'public' ? options.public : options.private
}

function assertBucketConfig(
  bucketConfig: AliOssBucketConfig,
  credentials: Pick<AliOssStorageOptions, 'accessKeyId' | 'accessKeySecret'>,
): asserts bucketConfig is Required<Pick<AliOssBucketConfig, 'bucket' | 'endpoint'>> & AliOssBucketConfig {
  if (!credentials.accessKeyId || !credentials.accessKeySecret) {
    throw new Error('AliOSS access key is not configured')
  }
  if (!bucketConfig.bucket || !bucketConfig.endpoint) {
    throw new Error('AliOSS bucket or endpoint is not configured')
  }
}

function createOssClient(
  credentials: Pick<AliOssStorageOptions, 'accessKeyId' | 'accessKeySecret'>,
  bucketConfig: AliOssBucketConfig,
) {
  assertBucketConfig(bucketConfig, credentials)

  return new OSS({
    accessKeyId: credentials.accessKeyId!,
    accessKeySecret: credentials.accessKeySecret!,
    bucket: bucketConfig.bucket!,
    endpoint: bucketConfig.endpoint!,
    secure: true,
  })
}

function readResponseHeaders(headers: unknown): Record<string, string | undefined> {
  if (!headers || typeof headers !== 'object') {
    return {}
  }

  return headers as Record<string, string | undefined>
}

function buildPublicCdnUrl(cdnDomain: string, objectPath: string): string {
  const base = cdnDomain.replace(/\/$/, '')
  return `${base}/${objectPath}`
}

/** 阿里云 CDN 鉴权方式 A */
function buildPrivateCdnUrl(cdnDomain: string, objectPath: string, authKey: string): string {
  const uri = `/${objectPath}`
  const timestamp = Math.floor(Date.now() / 1000) + 3600
  const rand = '0'
  const uid = '0'
  const hash = crypto
    .createHash('md5')
    .update(`${uri}-${timestamp}-${rand}-${uid}-${authKey}`)
    .digest('hex')
  const base = cdnDomain.replace(/\/$/, '')
  return `${base}${uri}?auth_key=${timestamp}-${rand}-${uid}-${hash}`
}

export function createAliOssStorageDriver(options: AliOssStorageOptions): IStorageDriver {
  const resolveStorage = (objectKey: string) => {
    const scene = parseSceneFromObjectKey(objectKey)
    const bucketConfig = resolveBucketConfig(options, scene)
    const fullObjectKey = buildFullObjectKey(bucketConfig.uploadDir, objectKey)
    const client = createOssClient(options, bucketConfig)
    return { bucketConfig, fullObjectKey, client }
  }

  return {
    async createUploadToken(input: CreateUploadTokenParams): Promise<UploadTokenResult> {
      const bucketConfig = resolveBucketConfig(options, input.scene)
      const fullObjectKey = buildFullObjectKey(bucketConfig.uploadDir, input.objectKey)
      const client = createOssClient(options, bucketConfig)

      const uploadUrl = client.signatureUrl(fullObjectKey, {
        method: 'PUT',
        expires: options.uploadTtlSeconds,
        'Content-Type': input.mimeType,
      })

      return {
        provider: 'alioss',
        objectKey: input.objectKey,
        uploadUrl,
        method: 'PUT',
        headers: {
          'Content-Type': input.mimeType,
        },
        expireAt: Date.now() + options.uploadTtlSeconds * 1000,
      }
    },

    async putObject(input: PutObjectParams): Promise<PutObjectResult> {
      const { client, fullObjectKey } = resolveStorage(input.objectKey)
      const result = await client.put(fullObjectKey, input.body, {
        headers: {
          'Content-Type': input.mimeType,
        },
      })

      const headers = readResponseHeaders(result.res.headers)

      return {
        objectKey: input.objectKey,
        etag: headers.etag,
        size: input.size,
      }
    },

    async deleteObject(objectKey: string): Promise<void> {
      const { client, fullObjectKey } = resolveStorage(objectKey)
      await client.delete(fullObjectKey)
    },

    async getObjectUrl(objectKey: string): Promise<string> {
      const scene = parseSceneFromObjectKey(objectKey)
      const bucketConfig = resolveBucketConfig(options, scene)
      const fullObjectKey = buildFullObjectKey(bucketConfig.uploadDir, objectKey)
      const visibility = resolveVisibilityForScene(scene)

      if (visibility === 'public' && bucketConfig.cdnDomain) {
        return buildPublicCdnUrl(bucketConfig.cdnDomain, fullObjectKey)
      }

      if (visibility === 'private' && bucketConfig.cdnDomain && bucketConfig.cdnAuthKey) {
        return buildPrivateCdnUrl(bucketConfig.cdnDomain, fullObjectKey, bucketConfig.cdnAuthKey)
      }

      const client = createOssClient(options, bucketConfig)
      return client.signatureUrl(fullObjectKey, {
        method: 'GET',
        expires: options.uploadTtlSeconds,
      })
    },

    async headObject(objectKey: string): Promise<HeadObjectResult | null> {
      const { client, fullObjectKey } = resolveStorage(objectKey)

      try {
        const result = await client.head(fullObjectKey)
        const headers = readResponseHeaders(result.res.headers)
        return {
          objectKey,
          size: Number(headers['content-length'] ?? 0),
          etag: headers.etag,
          mimeType: headers['content-type'],
        }
      } catch (error) {
        if (isNotFoundError(error)) {
          return null
        }
        throw error
      }
    },
  }
}

function isNotFoundError(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false
  }

  const status = 'status' in error ? error.status : undefined
  const code = 'code' in error ? error.code : undefined
  return status === 404 || code === 'NoSuchKey'
}
