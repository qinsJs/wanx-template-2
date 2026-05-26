import { bigint, index, pgTable, text, uuid, varchar } from 'drizzle-orm/pg-core'
import { basicSchema } from './basic.js'

export const fileResources = pgTable(
  'file_resources',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    type: text('type').notNull(),
    objectKey: varchar('object_key', { length: 512 }).notNull().unique(),
    visibility: text('visibility').notNull(),
    scene: text('scene').notNull(),
    provider: text('provider').notNull(),
    status: text('status').notNull(),
    originalName: varchar('original_name', { length: 255 }).notNull(),
    mimeType: varchar('mime_type', { length: 127 }).notNull(),
    size: bigint('size', { mode: 'number' }).notNull(),
    checksum: varchar('checksum', { length: 128 }),
    etag: varchar('etag', { length: 128 }),
    ...basicSchema,
  },
  (table) => [
    index('file_resources_checksum_idx').on(table.checksum),
    index('file_resources_status_idx').on(table.status),
  ],
)

export type PgFileResourceRow = typeof fileResources.$inferSelect
export type PgNewFileResourceRow = typeof fileResources.$inferInsert
