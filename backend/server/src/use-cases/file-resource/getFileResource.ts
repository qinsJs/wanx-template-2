import type { getFileResource } from 'contracts'
import { toFileResourceResult } from 'contracts/app/file-resource'
import type { FileResourceUseCaseDeps } from '#/use-cases/deps.js'

export function createGetFileResource(deps: FileResourceUseCaseDeps): getFileResource {
  return async (params) => {
    const model = await deps.fileResourceRepo.get(params.id)
    if (!model) return null

    return toFileResourceResult(model, (objectKey) => deps.storageDriver.getObjectUrl(objectKey))
  }
}
