import { z } from 'zod'

export const PaginationSchema = z.object({
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
  total: z.number().int().nonnegative(),
})

export const RespMetaSchema = z.object({
  code: z.string(),
  message: z.string(),
  pagination: PaginationSchema.optional(),
})

export const RespSchema = <T extends z.ZodTypeAny>(data: T) =>
  RespMetaSchema.extend({
    data,
  })
