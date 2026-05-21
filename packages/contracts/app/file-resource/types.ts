import { z } from 'zod'

/** 文件资源的业务类型，用于限制上传场景与后续展示方式。 */
export const FileResourceTypeSchema = z.enum(['image', 'video', 'pdf'])

/** 文件资源访问策略：public 表示公开访问，private 表示需要鉴权访问。 */
export const FileResourceVisibilitySchema = z.enum(['public', 'private'])

/** 上传执行模式：direct 表示前端直传存储，proxy 表示经由业务后端中转。 */
export const UploadModeSchema = z.enum(['direct', 'proxy'])

/** 前端执行上传时应使用的 HTTP method。 */
export const UploadMethodSchema = z.enum(['PUT', 'POST'])

export type FileResourceType = z.infer<typeof FileResourceTypeSchema>
export type FileResourceVisibility = z.infer<typeof FileResourceVisibilitySchema>
export type UploadMode = z.infer<typeof UploadModeSchema>
export type UploadMethod = z.infer<typeof UploadMethodSchema>
