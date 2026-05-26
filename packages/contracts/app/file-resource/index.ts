import type { IHttpRoute } from '../../transport/http/types.js'
import type { completeUpload } from './completeUpload.js'
import type { createUploadToken } from './createUploadToken.js'
import type { getFileResource } from './getFileResource.js'

export * from './types.js'
export * from './storage.js'
export * from './createUploadToken.js'
export * from './completeUpload.js'
export * from './abortUpload.js'
export * from './getFileResource.js'


export interface IFileResourceAction {
  createUploadToken: createUploadToken
  completeUpload: completeUpload
  getFileResource: getFileResource

  // abortUpload
  // deleteFileResource
  // createDownloadUrl
}



export const FILE_RESOURCE_HTTP = {
  createUploadToken: { path: '/file-resources/upload-sessions', method: 'POST' },
  completeUpload: { path: '/file-resources/upload-sessions/:uploadId/complete', method: 'POST' },
  getFileResource: { path: '/file-resources/:id', method: 'GET' },
} as const satisfies Record<keyof IFileResourceAction, IHttpRoute>
