import { z } from 'zod'

/** 文件资源的业务类型，用于限制上传场景与后续展示方式。 */
export const FileResourceTypeSchema = z.enum(['image', 'video', 'pdf', 'ppt', 'doc', 'xls', 'xlsx', 'docx', 'pptx'])

/** 文件使用场景 */
export const FileResourceSceneSchema = z.enum(['avatar'])

/** 文件资源访问策略：public 表示公开访问，private 表示需要鉴权访问。 */
export const FileResourceVisibilitySchema = z.enum(['public', 'private'])

export type FileResourceType = z.infer<typeof FileResourceTypeSchema>
export type FileResourceVisibility = z.infer<typeof FileResourceVisibilitySchema>


/** 上传执行模式：direct 表示前端直传存储，proxy 表示经由业务后端中转。 */
// export const UploadModeSchema = z.enum(['direct', 'proxy'])
// export type UploadMode = z.infer<typeof UploadModeSchema>

/** 前端执行上传时应使用的 HTTP method。 */
export const UploadMethodSchema = z.enum(['PUT', 'POST'])
export type UploadMethod = z.infer<typeof UploadMethodSchema>


// file resource result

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
