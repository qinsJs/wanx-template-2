import { sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  avatarResourceId: text('avatar_resource_id'),
  nickname: text('nickname').notNull(),

  email: text('email'),
  phone: text('phone'),

  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
})

export type SqliteUserRow = typeof users.$inferSelect
export type SqliteNewUserRow = typeof users.$inferInsert
