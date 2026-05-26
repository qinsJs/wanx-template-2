import {
  FILE_RESOURCE_HTTP,
  type ICompleteUploadParams,
  type ICreateUploadSessionParams,
  type ICreateUploadSessionResult,
  type IFileResourceResult,
} from 'contracts'
import type { AppHttpClient } from '../create-http-client'

export function createUploadToken(client: AppHttpClient, params: ICreateUploadSessionParams) {
  return client.request<ICreateUploadSessionResult>({
    url: FILE_RESOURCE_HTTP.createUploadToken.path,
    method: FILE_RESOURCE_HTTP.createUploadToken.method,
    data: params,
  })
}

export function completeUpload(client: AppHttpClient, params: ICompleteUploadParams) {
  return client.request<IFileResourceResult>({
    url: FILE_RESOURCE_HTTP.completeUpload.path.replace(':uploadId', params.uploadId),
    method: FILE_RESOURCE_HTTP.completeUpload.method,
    data: params,
  })
}
