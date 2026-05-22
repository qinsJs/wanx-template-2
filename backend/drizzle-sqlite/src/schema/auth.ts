import { sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const authAccounts = sqliteTable('auth_accounts', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull(),
  account: text('account').notNull().unique(),
  password: text('password').notNull(),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
})

export type SqliteAuthAccountRow = typeof authAccounts.$inferSelect
export type SqliteNewAuthAccountRow = typeof authAccounts.$inferInsert
