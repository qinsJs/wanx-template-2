import { z } from 'zod'
import { FileResourceTypeSchema, FileResourceVisibilitySchema } from './types.js'

/** 系统内已确认入库的文件资源。 */
export const FileResourceResultSchema = z.object({
  /** 系统内部文件资源 ID，业务侧应长期引用它，而不是直接引用对象存储 URL。 */
  id: z.string(),
  /** 可用于当前展示的访问 URL，未来可以是临时签名 URL。 */
  url: z.string(),
  /** 文件资源业务类型。 */
  type: FileResourceTypeSchema,
  /** 文件 MIME 类型，例如 image/png。 */
  mimeType: z.string(),
  /** 文件访问策略。 */
  visibility: FileResourceVisibilitySchema,
  /** 文件字节大小。 */
  size: z.number().int().nonnegative(),
  /** 存储层对象 key。 */
  objectKey: z.string(),
})

export type IFileResourceResult = z.infer<typeof FileResourceResultSchema>
