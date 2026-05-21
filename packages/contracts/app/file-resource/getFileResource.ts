import { z } from 'zod'
import type { IFileResourceResult } from './fileResourceResult.js'

export const GetFileResourceParamsSchema = z.object({
  id: z.string(),
})

export type IGetFileResourceParams = z.infer<typeof GetFileResourceParamsSchema>

/** 按 ID 获取文件资源。 */
export type getFileResource = (params: IGetFileResourceParams) => Promise<IFileResourceResult | null>
