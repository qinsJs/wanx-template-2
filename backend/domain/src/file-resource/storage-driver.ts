import type { FileResourceProvider } from "./repository.js";

export interface PutObjectParams {
    objectKey: string
    body: Blob | Buffer | ReadableStream
    mimeType: string
    size?: number
}

export interface PutObjectResult {
    objectKey: string
    etag?: string
    size?: number
}


export interface CreateUploadTokenParams {
    objectKey: string
    mimeType: string
    size: number
    expireSeconds: number
}


export interface UploadTokenResult {
    provider: FileResourceProvider;

    objectKey: string;

    /**
     * 前端直接请求的地址
     */

    uploadUrl: string;

    method: "PUT" | "POST";

    /**
     * 前端上传时必须携带的 headers
     */

    headers?: Record<string, string>;

    /**
     * 如果是 POST policy 上传，可以放 formData
     */

    formData?: Record<string, string>;

    expireAt: number;
}

/**
 * 文件存储驱动接口，如阿里云、腾讯云、华为云、MinIO、本地存储等
 */
export interface IStorageDriver {
    putObject(input: PutObjectParams): Promise<PutObjectResult>;

    deleteObject(key: string): Promise<void>;

    getObjectUrl(key: string): Promise<string>;

    createUploadToken(input: CreateUploadTokenParams): Promise<UploadTokenResult>;
}
