import type { EntityId } from "../types"

export type FileResourceType = "image" | "video" | "pdf"

/**
 * 数据来源
 * - mock
 * - upload 用户主动上传
 * - remote 后端返回
 * - system 系统内置资源
 */
export type FileResourceOrigin = "mock" | "remote" | "upload" | "system"

interface IFileResourceBaseModel {
    id: EntityId

    /**
     * image / video / pdf
     */
    type: FileResourceType

    origin?: FileResourceOrigin


    createdAt: Date
    updatedAt: Date
}

export interface IFileResourceBlobModel extends IFileResourceBaseModel {
    /**
     * IndexedDB 中真实存储的数据
     */
    sourceType: "blob"
    blob: Blob
}

export interface IFileResourceUrlModel extends IFileResourceBaseModel {
    /**
     * 远端 URL / Vite asset URL
     */
    sourceType: "url"
    url: string
}

export type IFileResourceModel = IFileResourceBlobModel | IFileResourceUrlModel
