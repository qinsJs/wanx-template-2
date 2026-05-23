import { sqliteTable, text } from 'drizzle-orm/sqlite-core'
import { basicSchema } from './basic.js'

export const authAccounts = sqliteTable('auth_accounts', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  account: text('account').notNull().unique(),
  password: text('password').notNull(),

  ...basicSchema
})

export type SqliteAuthAccountRow = typeof authAccounts.$inferSelect
export type SqliteNewAuthAccountRow = typeof authAccounts.$inferInsert
