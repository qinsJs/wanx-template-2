import type { IFileResourceModel, IStorageDriver } from '@wanx/domain'
import type { IFileResourceResult } from 'contracts'

export async function toFileResourceResult(
  resource: IFileResourceModel,
  storageDriver: IStorageDriver,
): Promise<IFileResourceResult> {
  return {
    id: resource.id,
    url: await storageDriver.getObjectUrl(resource.objectKey),
    type: resource.type,
    mimeType: resource.mimeType,
    visibility: resource.visibility,
    size: resource.size,
    objectKey: resource.objectKey,
  }
}
