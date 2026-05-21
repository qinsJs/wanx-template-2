import { z } from 'zod'

/** 放弃一次尚未完成的上传会话。 */
export const AbortUploadParamsSchema = z.object({
  uploadId: z.string(),
  objectKey: z.string(),
})

export type IAbortUploadParams = z.infer<typeof AbortUploadParamsSchema>

/** 放弃未完成的上传会话。 */
export type abortUpload = (params: IAbortUploadParams) => Promise<null>
