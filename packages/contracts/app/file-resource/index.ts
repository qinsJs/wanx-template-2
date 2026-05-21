import type { IHttpRoute } from '../../transport/http/types.js'
import type { abortUpload } from './abortUpload.js'
import type { completeUpload } from './completeUpload.js'
import type { createUploadSession } from './createUploadSession.js'
import type { getFileResource } from './getFileResource.js'

export {
  FileResourceTypeSchema,
  FileResourceVisibilitySchema,
  UploadMethodSchema,
  UploadModeSchema,
  type FileResourceType,
  type FileResourceVisibility,
  type UploadMethod,
  type UploadMode,
} from './types.js'
export { FileResourceResultSchema, type IFileResourceResult } from './fileResourceResult.js'
export {
  CreateUploadSessionParamsSchema,
  CreateUploadSessionResultSchema,
  type ICreateUploadSessionParams,
  type ICreateUploadSessionResult,
  type createUploadSession,
} from './createUploadSession.js'
export {
  CompleteUploadParamsSchema,
  type ICompleteUploadParams,
  type completeUpload,
} from './completeUpload.js'
export { AbortUploadParamsSchema, type IAbortUploadParams, type abortUpload } from './abortUpload.js'
export {
  GetFileResourceParamsSchema,
  type IGetFileResourceParams,
  type getFileResource,
} from './getFileResource.js'

export interface IFileResourceAction {
  createUploadSession: createUploadSession
  completeUpload: completeUpload
  abortUpload: abortUpload
  getFileResource: getFileResource
}

export const FILE_RESOURCE_HTTP = {
  createUploadSession: { path: '/file-resources/upload-sessions', method: 'POST' },
  completeUpload: { path: '/file-resources/upload-sessions/:uploadId/complete', method: 'POST' },
  abortUpload: { path: '/file-resources/upload-sessions/:uploadId', method: 'DELETE' },
  getFileResource: { path: '/file-resources/:id', method: 'GET' },
} as const satisfies Record<keyof IFileResourceAction, IHttpRoute>
