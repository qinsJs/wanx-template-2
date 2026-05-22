import { createId } from "../common"
import type {
    FileResourceOrigin,
    FileResourceType,
    IFileResourceBlobModel,
    IFileResourceModel,
    IFileResourceUrlModel,
} from "./domain"

// ******************************************************
// 辅助函数 / 工具函数
// ******************************************************

export function createFileResourceByBlob(
    type: FileResourceType,
    blob: Blob,
    origin: FileResourceOrigin = "mock",
): IFileResourceBlobModel {
    return {
        id: createId(),
        blob,
        type,
        sourceType: "blob",
        origin,
        createdAt: new Date(),
        updatedAt: new Date(),
    }
}

export function createFileResourceByUrl(
    type: FileResourceType,
    url: string,
    origin: FileResourceOrigin = "mock",
): IFileResourceUrlModel {
    return {
        id: createId(),
        url,
        type,
        sourceType: "url",
        origin,
        createdAt: new Date(),
        updatedAt: new Date(),
    }
}

/**
 * 为文件资源创建可用于展示的 URL。
 *
 * 当资源来源是 blob 时，本函数会创建 object URL；调用方在不再使用时应调用
 * revokeFileResourceUrl 释放它。
 */
export function createFileResourceUrl(model: IFileResourceModel | null): string {
    if (!model) return ""
    if (model.sourceType === "blob") {
        return URL.createObjectURL(model.blob)
    }
    if (model.sourceType === "url") {
        return model.url
    }
    return ""
}

/**
 * 释放 createFileResourceUrl 为 blob 资源创建的 object URL。
 */
export function revokeFileResourceUrl(url: string): void {
    if (!url.startsWith("blob:")) {
        return
    }

    URL.revokeObjectURL(url)
}
