import type { FileResourceModuleDeps, FileResourceUseCases } from '#/modules/file-resource/types.js'
import { createCompleteUpload } from '#/modules/file-resource/use-cases/complete-upload.js'
import { createCreateUploadToken } from '#/modules/file-resource/use-cases/create-upload-token.js'
import { createGetFileResource } from '#/modules/file-resource/use-cases/get-file-resource.js'

export function createFileResourceUseCases(deps: FileResourceModuleDeps): FileResourceUseCases {
  return {
    createUploadToken: createCreateUploadToken(deps),
    completeUpload: createCompleteUpload(deps),
    getFileResource: createGetFileResource(deps),
  }
}
