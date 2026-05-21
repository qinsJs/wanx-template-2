import { z } from 'zod'
import type { IFileResourceResult } from './fileResourceResult.js'
import { FileResourceTypeSchema } from './types.js'

/** 前端上传完成后，向后端确认并创建系统文件资源。 */
export const CompleteUploadParamsSchema = z.object({
  /** 上传会话 ID。 */
  uploadId: z.string(),
  /** 存储层对象 key，应与 createUploadSession 返回一致。 */
  objectKey: z.string(),
  /** 文件资源业务类型。 */
  type: FileResourceTypeSchema,
  /** 原始文件名。 */
  filename: z.string().min(1),
  /** 文件 MIME 类型。 */
  mimeType: z.string().min(1),
  /** 文件字节大小。 */
  size: z.number().int().nonnegative(),
  /** 可选文件校验和，建议使用 SHA-256。 */
  checksum: z.string().optional(),
  /** 存储服务返回的实体标识，例如 OSS/S3 ETag。 */
  etag: z.string().optional(),
})

export type ICompleteUploadParams = z.infer<typeof CompleteUploadParamsSchema>

/** 确认上传完成并创建文件资源。 */
export type completeUpload = (params: ICompleteUploadParams) => Promise<IFileResourceResult>
