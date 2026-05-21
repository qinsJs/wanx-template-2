import { z } from 'zod'
import {
  FileResourceTypeSchema,
  FileResourceVisibilitySchema,
  UploadMethodSchema,
  UploadModeSchema,
} from './types.js'

/** 创建上传会话前，前端告知后端的文件元信息。 */
export const CreateUploadSessionParamsSchema = z.object({
  /** 文件资源业务类型。 */
  type: FileResourceTypeSchema,
  /** 原始文件名，仅作为元信息与生成 objectKey 的参考，不应作为可信路径。 */
  filename: z.string().min(1),
  /** 文件 MIME 类型。 */
  mimeType: z.string().min(1),
  /** 文件字节大小。 */
  size: z.number().int().positive(),
  /** 文件访问策略；不传时由后端按 private 处理。 */
  visibility: FileResourceVisibilitySchema.optional(),
  /** 可选文件校验和，建议使用 SHA-256。 */
  checksum: z.string().optional(),
})

/** 后端创建的上传会话，前端按其中信息完成实际上传。 */
export const CreateUploadSessionResultSchema = z.object({
  /** 上传会话 ID，用于 complete/abort。 */
  uploadId: z.string(),
  /** 上传模式：直传或后端中转。 */
  mode: UploadModeSchema,
  /** 上传请求方法。 */
  method: UploadMethodSchema,
  /** 前端实际上传目标 URL。 */
  uploadUrl: z.string(),
  /** 存储层对象 key。 */
  objectKey: z.string(),
  /** direct PUT 等模式下需要携带的请求头。 */
  headers: z.record(z.string(), z.string()).optional(),
  /** direct POST form 模式下需要提交的 form fields。 */
  fields: z.record(z.string(), z.string()).optional(),
  /** 上传会话过期时间，ISO 字符串。 */
  expiresAt: z.string(),
})

export type ICreateUploadSessionParams = z.infer<typeof CreateUploadSessionParamsSchema>
export type ICreateUploadSessionResult = z.infer<typeof CreateUploadSessionResultSchema>

/** 创建文件上传会话。 */
export type createUploadSession = (
  params: ICreateUploadSessionParams,
) => Promise<ICreateUploadSessionResult>
