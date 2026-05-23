import { sqliteTable, text } from 'drizzle-orm/sqlite-core'
import { basicSchema } from './basic.js'

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  avatarResourceId: text('avatar_resource_id'),
  nickname: text('nickname').notNull(),

  email: text('email'),
  phone: text('phone'),

  ...basicSchema
})

export type SqliteUserRow = typeof users.$inferSelect
export type SqliteNewUserRow = typeof users.$inferInsert
