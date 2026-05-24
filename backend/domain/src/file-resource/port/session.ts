import type { UploadSessionStatus, FileResourceScene, FileResourceVisibility, FileResourceProvider, FileResourceType } from "../vocabulary.js"

export interface IUploadSessionModel {
  id: string
  status: UploadSessionStatus
  scene: FileResourceScene
  visibility: FileResourceVisibility
  provider: FileResourceProvider
  objectKey: string
  originalName: string
  mimeType: string
  size: number
  type: FileResourceType
  checksum?: string
  expireAt: number
  createdAt: number
}

export interface IUploadSessionStore {
  save(session: IUploadSessionModel): Promise<void>
  get(id: string): Promise<IUploadSessionModel | null>
  delete(id: string): Promise<void>
}
