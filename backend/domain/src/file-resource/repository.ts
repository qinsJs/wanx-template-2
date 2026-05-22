/** 文件资源的业务类型，用于限制上传场景与后续展示方式。 */
export type FileResourceType = 'image' | 'video' | 'audio' | 'pdf' | 'ppt' | 'doc' | 'xls'

/** 文件资源访问策略。 */
export type FileResourceVisibility = 'public' | 'private'

export type FileResourceScene = 'avatar' | 'article' | 'video' | 'attachment'

export type FileResourceProvider = 'local' | 'alioss'

export type FileResourceStatus = 'pending' | 'completed' | 'failed'

/** 系统内已确认入库的文件资源。 */
export interface IFileResourceModel {
  id: string

  type: FileResourceType
  objectKey: string

  visibility: FileResourceVisibility
  scene: FileResourceScene
  provider: FileResourceProvider
  status: FileResourceStatus

  /**
   * 原始文件名
   */
  originalName: string
  mimeType: string
  size: number

  checksum?: string
  etag?: string

}

export type ICreateFileResourceData = Omit<IFileResourceModel, 'id'>

export interface IFileResourceRepository {
  create(data: ICreateFileResourceData): Promise<IFileResourceModel>
  get(id: string): Promise<IFileResourceModel | null>

  findByObjectKey(objectKey: string): Promise<IFileResourceModel | null>

  findByChecksum?(checksum: string): Promise<IFileResourceModel | null>
}
