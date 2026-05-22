import type { FileResourceScene, FileResourceVisibility, FileResourceProvider, FileResourceType } from "./repository.js"

export type UploadSessionStatus = 'pending' | 'completed' | 'expired'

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