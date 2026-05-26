import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import { basicSchema } from './basic.js'

export const fileResources = sqliteTable('file_resources', {
  id: text('id').primaryKey(),
  type: text('type').notNull(),
  objectKey: text('object_key').notNull().unique(),
  visibility: text('visibility').notNull(),
  scene: text('scene').notNull(),
  provider: text('provider').notNull(),
  status: text('status').notNull(),
  originalName: text('original_name').notNull(),
  mimeType: text('mime_type').notNull(),
  size: integer('size').notNull(),
  checksum: text('checksum'),
  etag: text('etag'),

  ...basicSchema,
})

export type SqliteFileResourceRow = typeof fileResources.$inferSelect
export type SqliteNewFileResourceRow = typeof fileResources.$inferInsert
