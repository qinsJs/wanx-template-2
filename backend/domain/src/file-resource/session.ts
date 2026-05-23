import type { IUploadSessionModel } from './repository.js'

export interface IUploadSessionStore {
  save(session: IUploadSessionModel): Promise<void>
  get(id: string): Promise<IUploadSessionModel | null>
  delete(id: string): Promise<void>
}
