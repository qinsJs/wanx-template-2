import { eq } from 'drizzle-orm'
import { hashPassword, verifyPassword } from '@wanx/node'
import type { IAuthModel, IAuthUserRepository, ICreateAuthData } from '@wanx/domain'
import { authAccounts } from '../schema/auth.js'
import type { SqliteDbExecutor } from '../db.js'

function nowIso(): string {
  return new Date().toISOString()
}

function toAuthModel(row: typeof authAccounts.$inferSelect): IAuthModel {
  return {
    id: row.id,
    userId: row.userId,
    account: row.account,
    passwordHash: row.password,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}

export class AuthUserRepository implements IAuthUserRepository {
  constructor(private readonly db: SqliteDbExecutor) {}

  async create(data: ICreateAuthData): Promise<IAuthModel> {
    const timestamp = nowIso()
    const row = {
      id: crypto.randomUUID(),
      userId: data.userId,
      account: data.account,
      password: hashPassword(data.password),
      createdAt: timestamp,
      updatedAt: timestamp,
    }

    await this.db.insert(authAccounts).values(row)
    return toAuthModel(row)
  }

  async getByAccount(account: string): Promise<IAuthModel | null> {
    const rows = await this.db.select().from(authAccounts).where(eq(authAccounts.account, account)).limit(1)
    return rows[0] ? toAuthModel(rows[0]) : null
  }

  async getByUserId(userId: string): Promise<IAuthModel | null> {
    const rows = await this.db.select().from(authAccounts).where(eq(authAccounts.userId, userId)).limit(1)
    return rows[0] ? toAuthModel(rows[0]) : null
  }

  async validatePassword(account: string, password: string): Promise<IAuthModel | null> {
    const auth = await this.getByAccount(account)
    if (!auth || !verifyPassword(password, auth.passwordHash)) return null
    return auth
  }
}
