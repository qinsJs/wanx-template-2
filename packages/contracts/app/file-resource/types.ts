import { z } from 'zod'
import {
  FILE_RESOURCE_SCENES,
  FILE_RESOURCE_TYPES,
  FILE_RESOURCE_VISIBILITIES,
  UPLOAD_METHODS,
} from '@wanx/domain'

export const FileResourceTypeSchema = z.enum(FILE_RESOURCE_TYPES)
export const FileResourceSceneSchema = z.enum(FILE_RESOURCE_SCENES)
export const FileResourceVisibilitySchema = z.enum(FILE_RESOURCE_VISIBILITIES)
export const UploadMethodSchema = z.enum(UPLOAD_METHODS)

export type FileResourceType = z.infer<typeof FileResourceTypeSchema>
export type FileResourceVisibility = z.infer<typeof FileResourceVisibilitySchema>

/** 系统内已确认入库的文件资源（API 出参）。 */
export const FileResourceResultSchema = z.object({
  id: z.string(),
  url: z.string(),
  type: FileResourceTypeSchema,
  mimeType: z.string(),
  visibility: FileResourceVisibilitySchema,
  size: z.number().int().nonnegative(),
  objectKey: z.string(),
})

export type IFileResourceResult = z.infer<typeof FileResourceResultSchema>
