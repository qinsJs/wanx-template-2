import type { FileResourceProvider, FileResourceScene } from '../vocabulary.js'

export interface PutObjectParams {
  objectKey: string
  body: Blob | Buffer | ReadableStream
  mimeType: string
  size?: number
}

export interface PutObjectResult {
  objectKey: string
  etag?: string
  size?: number
}

export interface CreateUploadTokenParams {
  scene: FileResourceScene
  objectKey: string
  mimeType: string
  size: number
}

export interface UploadTokenResult {
  provider: FileResourceProvider
  objectKey: string
  uploadUrl: string
  method: 'PUT' | 'POST'
  headers?: Record<string, string>
  formData?: Record<string, string>
  expireAt: number
}

export interface HeadObjectResult {
  objectKey: string
  size: number
  etag?: string
  mimeType?: string
}

/**
 * 文件存储驱动接口，如阿里云、腾讯云、华为云、MinIO、本地存储等。
 *
 * - `createUploadToken` 必须返回前端可直接使用的完整 `uploadUrl`
 * - `getObjectUrl` 供 getFileResource 生成访问地址；访问该 URL 属于存储层行为，不是 FileResourceAction
 */
export interface IStorageDriver {

  createUploadToken(input: CreateUploadTokenParams): Promise<UploadTokenResult>

  putObject(input: PutObjectParams): Promise<PutObjectResult>
  deleteObject(key: string): Promise<void>
  getObjectUrl(key: string): Promise<string>
  headObject(objectKey: string): Promise<HeadObjectResult | null>
}
