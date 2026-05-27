import { createReadStream } from 'node:fs'
import { mkdir, stat, unlink, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { Readable } from 'node:stream'
import {
  type CreateUploadTokenParams,
  type HeadObjectResult,
  type IStorageDriver,
  type PutObjectParams,
  type UploadTokenResult,
} from '@wanx/domain'
import {
  buildAccessObjectUrlForKey,
  buildUploadObjectUrl,
  type LocalStorageUrlContext,
} from '#/modules/file-resource/infra/storage/local-storage-url.js'
import { resolveUploadDirForObjectKey } from '#/modules/file-resource/infra/storage/storage-path.js'

export interface LocalStorageUploadDirConfig {
  uploadDir: string
}

export interface LocalStoragePathOptions {
  basePath: string
  public: LocalStorageUploadDirConfig
  private: LocalStorageUploadDirConfig
}

export interface LocalStorageHttpConfig extends LocalStoragePathOptions, LocalStorageUrlContext {}

export interface LocalStorageDriverOptions extends LocalStorageHttpConfig {
  uploadTtlSeconds: number
}

function resolveObjectPath(options: LocalStoragePathOptions, objectKey: string): string {
  const uploadDir = resolveUploadDirForObjectKey(
    objectKey,
    options.public.uploadDir,
    options.private.uploadDir,
  )
  const normalized = path.normalize(objectKey).replace(/^(\.\.(\/|\\|$))+/, '')
  if (normalized.includes('..')) {
    throw new Error('Invalid objectKey')
  }
  return path.join(options.basePath, uploadDir, normalized)
}

export function createLocalStorageDriver(options: LocalStorageDriverOptions): IStorageDriver {
  const { uploadTtlSeconds, ...urlContext } = options
  const pathOptions: LocalStoragePathOptions = {
    basePath: options.basePath,
    public: options.public,
    private: options.private,
  }

  return {
    async createUploadToken(input: CreateUploadTokenParams): Promise<UploadTokenResult> {
      void input.scene

      return {
        provider: 'local',
        objectKey: input.objectKey,
        uploadUrl: buildUploadObjectUrl(urlContext, input.objectKey),
        method: 'PUT',
        headers: {
          'Content-Type': input.mimeType,
        },
        expireAt: Date.now() + uploadTtlSeconds * 1000,
      }
    },

    async putObject(input: PutObjectParams) {
      const filePath = resolveObjectPath(pathOptions, input.objectKey)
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
      const filePath = resolveObjectPath(pathOptions, objectKey)
      await unlink(filePath).catch(() => undefined)
    },

    async getObjectUrl(objectKey: string): Promise<string> {
      return buildAccessObjectUrlForKey(urlContext, pathOptions, objectKey)
    },

    async headObject(objectKey: string): Promise<HeadObjectResult | null> {
      const filePath = resolveObjectPath(pathOptions, objectKey)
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

export async function readLocalObject(
  options: LocalStoragePathOptions,
  objectKey: string,
): Promise<{
  stream: Readable
  size: number
} | null> {
  const filePath = resolveObjectPath(options, objectKey)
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
