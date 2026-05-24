import type { FileResourceType, FileResourceVisibility, FileResourceScene, FileResourceProvider, FileResourceStatus, UploadSessionStatus } from '../vocabulary.js'


/** 系统内已确认入库的文件资源。 */
export interface IFileResourceModel {
  id: string
  type: FileResourceType
  objectKey: string
  visibility: FileResourceVisibility
  scene: FileResourceScene
  provider: FileResourceProvider
  status: FileResourceStatus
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
