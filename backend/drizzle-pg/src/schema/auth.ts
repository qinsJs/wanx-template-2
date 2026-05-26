import { index, pgTable, text, uuid, varchar } from 'drizzle-orm/pg-core'
import { basicSchema } from './basic.js'
import { users } from './user.js'

export const authAccounts = pgTable(
  'auth_accounts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    account: varchar('account', { length: 64 }).notNull().unique(),
    password: text('password').notNull(),
    ...basicSchema,
  },
  (table) => [index('auth_accounts_user_id_idx').on(table.userId)],
)

export type PgAuthAccountRow = typeof authAccounts.$inferSelect
export type PgNewAuthAccountRow = typeof authAccounts.$inferInsert
