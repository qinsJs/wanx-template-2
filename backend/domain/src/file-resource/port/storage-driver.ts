import type { FileResourceProvider } from '../vocabulary.js'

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
  objectKey: string
  mimeType: string
  size: number
  expireSeconds: number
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

/** 文件存储驱动接口，如阿里云、腾讯云、华为云、MinIO、本地存储等。 */
export interface IStorageDriver {

  createUploadToken(input: CreateUploadTokenParams): Promise<UploadTokenResult>

  putObject(input: PutObjectParams): Promise<PutObjectResult>
  deleteObject(key: string): Promise<void>
  getObjectUrl(key: string): Promise<string>
  headObject(objectKey: string): Promise<HeadObjectResult | null>
}
