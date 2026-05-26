import { eq } from 'drizzle-orm'
import type { ICreateUserData, IUserModel, IUserRepository } from '@wanx/domain'
import { users } from '../schema/user.js'
import type { SqliteDbExecutor } from '../db.js'

function nowIso(): string {
  return new Date().toISOString()
}

function toUserModel(row: typeof users.$inferSelect): IUserModel {
  return {
    id: row.id,
    avatarResourceId: row.avatarResourceId,
    nickname: row.nickname,
    email: row.email,
    phone: row.phone,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}

export class UserRepository implements IUserRepository {
  constructor(private readonly db: SqliteDbExecutor) {}

  async create(data: ICreateUserData): Promise<IUserModel> {
    const timestamp = nowIso()
    const row = {
      id: crypto.randomUUID(),
      avatarResourceId: data.avatarResourceId ?? null,
      nickname: data.nickname,
      email: data.email ?? null,
      phone: data.phone ?? null,
      createdAt: timestamp,
      updatedAt: timestamp,
    }

    await this.db.insert(users).values(row)
    return toUserModel(row)
  }

  async getById(id: string): Promise<IUserModel | null> {
    const rows = await this.db.select().from(users).where(eq(users.id, id)).limit(1)
    return rows[0] ? toUserModel(rows[0]) : null
  }

  async getByEmail(email: string): Promise<IUserModel | null> {
    const rows = await this.db.select().from(users).where(eq(users.email, email)).limit(1)
    return rows[0] ? toUserModel(rows[0]) : null
  }

  async getByPhone(phone: string): Promise<IUserModel | null> {
    const rows = await this.db.select().from(users).where(eq(users.phone, phone)).limit(1)
    return rows[0] ? toUserModel(rows[0]) : null
  }

  async update(model: IUserModel): Promise<IUserModel | null> {
    const existing = await this.getById(model.id)
    if (!existing) return null

    const updatedAt = nowIso()
    await this.db.update(users).set({
      avatarResourceId: model.avatarResourceId,
      nickname: model.nickname,
      email: model.email,
      phone: model.phone,
      updatedAt,
    }).where(eq(users.id, model.id))

    return { ...model, updatedAt }
  }

  async deleteById(id: string): Promise<void> {
    await this.db.delete(users).where(eq(users.id, id))
  }
}
