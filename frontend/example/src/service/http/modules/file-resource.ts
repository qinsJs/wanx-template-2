import { FILE_RESOURCE_HTTP, type IGetFileResourceParams, type IFileResourceResult } from 'contracts'
import type { AppHttpClient } from '../create-http-client'

export function getFileResource(client: AppHttpClient, params: IGetFileResourceParams) {
  return client.request<IFileResourceResult | null>({
    url: FILE_RESOURCE_HTTP.getFileResource.path.replace(':id', params.id),
    method: FILE_RESOURCE_HTTP.getFileResource.method,
  })
}
