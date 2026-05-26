import { createReadStream } from 'node:fs'
import { mkdir, stat, unlink, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { Readable } from 'node:stream'
import type {
  CreateUploadTokenParams,
  HeadObjectResult,
  IStorageDriver,
  PutObjectParams,
  UploadTokenResult,
} from '@wanx/domain'

export const LOCAL_STORAGE_OBJECT_PATH = '/storage/objects'

export interface LocalStorageDriverOptions {
  basePath: string
  localFileStorageBaseUrl: string
  uploadTtlSeconds: number
}

function resolveObjectPath(basePath: string, objectKey: string): string {
  const normalized = path.normalize(objectKey).replace(/^(\.\.(\/|\\|$))+/, '')
  if (normalized.includes('..')) {
    throw new Error('Invalid objectKey')
  }
  return path.join(basePath, normalized)
}

export function encodeStorageObjectKey(objectKey: string): string {
  return objectKey.split('/').map(encodeURIComponent).join('/')
}

export function buildStorageObjectUrl(localFileStorageBaseUrl: string, objectKey: string): string {
  const encoded = encodeStorageObjectKey(objectKey)
  return `${localFileStorageBaseUrl}${LOCAL_STORAGE_OBJECT_PATH}/${encoded}`
}

export function createLocalStorageDriver(options: LocalStorageDriverOptions): IStorageDriver {
  const { basePath, localFileStorageBaseUrl, uploadTtlSeconds } = options

  return {
    async createUploadToken(input: CreateUploadTokenParams): Promise<UploadTokenResult> {
      // scene 供 OSS 等驱动选择 bucket/前缀；本地 objectKey 已含 scene 段
      void input.scene

      return {
        provider: 'local',
        objectKey: input.objectKey,
        uploadUrl: buildStorageObjectUrl(localFileStorageBaseUrl, input.objectKey),
        method: 'PUT',
        headers: {
          'Content-Type': input.mimeType,
        },
        expireAt: Date.now() + uploadTtlSeconds * 1000,
      }
    },

    async putObject(input: PutObjectParams) {
      const filePath = resolveObjectPath(basePath, input.objectKey)
      await mkdir(path.dirname(filePath), { recursive: true })

      if (input.body instanceof Blob) {
        const buffer = Buffer.from(await input.body.arrayBuffer())
        await writeFile(filePath, buffer)
        return { objectKey: input.objectKey, size: buffer.byteLength }
      }

      if (Buffer.isBuffer(input.body)) {
        await writeFile(filePath, input.body)
        return { objectKey: input.objectKey, size: input.body.byteLength }
      }

      if (input.body instanceof ReadableStream) {
        const buffer = Buffer.from(await new Response(input.body).arrayBuffer())
        await writeFile(filePath, buffer)
        return { objectKey: input.objectKey, size: buffer.byteLength }
      }

      throw new Error('Unsupported upload body type')
    },

    async deleteObject(objectKey: string): Promise<void> {
      const filePath = resolveObjectPath(basePath, objectKey)
      await unlink(filePath).catch(() => undefined)
    },

    async getObjectUrl(objectKey: string): Promise<string> {
      return buildStorageObjectUrl(localFileStorageBaseUrl, objectKey)
    },

    async headObject(objectKey: string): Promise<HeadObjectResult | null> {
      const filePath = resolveObjectPath(basePath, objectKey)
      try {
        const fileStat = await stat(filePath)
        if (!fileStat.isFile()) {
          return null
        }

        return {
          objectKey,
          size: fileStat.size,
        }
      } catch {
        return null
      }
    },
  }
}

export async function readLocalObject(basePath: string, objectKey: string): Promise<{
  stream: Readable
  size: number
} | null> {
  const filePath = resolveObjectPath(basePath, objectKey)
  try {
    const fileStat = await stat(filePath)
    if (!fileStat.isFile()) {
      return null
    }
    return {
      stream: createReadStream(filePath),
      size: fileStat.size,
    }
  } catch {
    return null
  }
}
