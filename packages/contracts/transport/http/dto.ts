import type { z } from 'zod'
import type { PaginationSchema, RespMetaSchema } from './schema.js'

export type IPagination = z.infer<typeof PaginationSchema>

export type IResp<T = unknown> = z.infer<typeof RespMetaSchema> & {
  data: T
}
