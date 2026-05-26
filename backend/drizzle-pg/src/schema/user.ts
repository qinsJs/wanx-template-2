import { index, pgTable, uuid, varchar } from 'drizzle-orm/pg-core'
import { basicSchema } from './basic.js'
import { fileResources } from './file-resource.js'

export const users = pgTable(
  'users',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    avatarResourceId: uuid('avatar_resource_id').references(() => fileResources.id, {
      onDelete: 'set null',
    }),
    nickname: varchar('nickname', { length: 64 }).notNull(),
    email: varchar('email', { length: 255 }).unique(),
    phone: varchar('phone', { length: 32 }).unique(),
    ...basicSchema,
  },
  (table) => [index('users_avatar_resource_id_idx').on(table.avatarResourceId)],
)

export type PgUserRow = typeof users.$inferSelect
export type PgNewUserRow = typeof users.$inferInsert
