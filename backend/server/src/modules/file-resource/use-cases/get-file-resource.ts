import type { getFileResource } from 'contracts'
import type { FileResourceModuleDeps } from '#/modules/file-resource/types.js'
import { toFileResourceResult } from '#/modules/file-resource/use-cases/to-file-resource-result.js'

export function createGetFileResource(deps: FileResourceModuleDeps): getFileResource {
  return async (params) => {
    const resource = await deps.fileResourceRepo.get(params.id)
    if (!resource || resource.status !== 'completed') {
      return null
    }

    return toFileResourceResult(resource, deps.storageDriver)
  }
}
