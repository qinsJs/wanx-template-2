import { createFileResourceUrl, fileResourceRepo } from 'frontend-repo'
import type { IGetFileResourceParams, IFileResourceResult } from 'contracts'

export async function getFileResource(
  params: IGetFileResourceParams,
): Promise<IFileResourceResult | null> {
  const model = await fileResourceRepo.get(params.id)
  if (!model) {
    return null
  }

  return {
    id: model.id,
    url: createFileResourceUrl(model),
    type: model.type,
    mimeType: model.type === 'image' ? 'image/*' : 'application/octet-stream',
    visibility: 'public',
    size: model.sourceType === 'blob' ? model.blob.size : 0,
    objectKey: model.id,
  }
}
