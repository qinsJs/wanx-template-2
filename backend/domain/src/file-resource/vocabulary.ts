/** 文件资源的业务类型，用于限制上传场景与后续展示方式。 */
export const FILE_RESOURCE_TYPES = [
  'image',
  'video',
  'pdf',
  'ppt',
  'doc',
  'xls',
  'xlsx',
  'docx',
  'pptx',
] as const
export type FileResourceType = (typeof FILE_RESOURCE_TYPES)[number]

/** 文件使用场景。 */
export const FILE_RESOURCE_SCENES = ['avatar', 'article', 'video', 'attachment'] as const
export type FileResourceScene = (typeof FILE_RESOURCE_SCENES)[number]

/** 文件资源访问策略。 */
export const FILE_RESOURCE_VISIBILITIES = ['public', 'private'] as const
export type FileResourceVisibility = (typeof FILE_RESOURCE_VISIBILITIES)[number]

export const FILE_RESOURCE_PROVIDERS = ['local', 'alioss'] as const
export type FileResourceProvider = (typeof FILE_RESOURCE_PROVIDERS)[number]

export const FILE_RESOURCE_STATUSES = ['pending', 'completed', 'failed'] as const
export type FileResourceStatus = (typeof FILE_RESOURCE_STATUSES)[number]

export const UPLOAD_SESSION_STATUSES = ['pending', 'completed', 'expired'] as const
export type UploadSessionStatus = (typeof UPLOAD_SESSION_STATUSES)[number]

export const UPLOAD_METHODS = ['PUT', 'POST'] as const
export type UploadMethod = (typeof UPLOAD_METHODS)[number]

/** 本地存储 PUT 上传时携带的上传会话 ID 请求头，值对应 createUploadToken 返回的 uploadId。 */
export const UPLOAD_SESSION_ID_HEADER = 'X-Upload-Session-Id'
