import type { Hono } from 'hono'
import {
  CompleteUploadParamsSchema,
  CreateUploadSessionParamsSchema,
  FILE_RESOURCE_HTTP,
  GetFileResourceParamsSchema,
  okk,
} from 'contracts'
import { appError } from '#/error/factory.js'
import { mValidator } from '#/middleware/my-zod-validator.js'
import type { FileResourceUseCases } from '#/modules/file-resource/types.js'

export function registerFileResourceRoutes(api: Hono, useCases: FileResourceUseCases): void {
  api.post(
    FILE_RESOURCE_HTTP.createUploadToken.path,
    mValidator(CreateUploadSessionParamsSchema),
    async (c) => {
      return c.json(okk(await useCases.createUploadToken(c.req.valid('json'))))
    },
  )

  api.post(
    FILE_RESOURCE_HTTP.completeUpload.path,
    mValidator(CompleteUploadParamsSchema),
    async (c) => {
      const uploadId = c.req.param('uploadId')
      const body = c.req.valid('json')
      return c.json(okk(await useCases.completeUpload({ ...body, uploadId })))
    },
  )

  api.get(
    FILE_RESOURCE_HTTP.getFileResource.path,
    async (c) => {
      const parsed = GetFileResourceParamsSchema.safeParse({ id: c.req.param('id') })
      if (!parsed.success) {
        throw appError.badRequest()
      }

      const resource = await useCases.getFileResource(parsed.data)
      if (!resource) {
        throw appError.notFound()
      }

      return c.json(okk(resource))
    },
  )
}
