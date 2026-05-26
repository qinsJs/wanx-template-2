import { eq } from 'drizzle-orm'
import type {
  ICreateFileResourceData,
  IFileResourceModel,
  IFileResourceRepository,
} from '@wanx/domain'
import type { SqliteDbExecutor } from '../db.js'
import { fileResources } from '../schema/file-resource.js'

function nowIso(): string {
  return new Date().toISOString()
}

function toFileResourceModel(row: typeof fileResources.$inferSelect): IFileResourceModel {
  return {
    id: row.id,
    type: row.type as IFileResourceModel['type'],
    objectKey: row.objectKey,
    visibility: row.visibility as IFileResourceModel['visibility'],
    scene: row.scene as IFileResourceModel['scene'],
    provider: row.provider as IFileResourceModel['provider'],
    status: row.status as IFileResourceModel['status'],
    originalName: row.originalName,
    mimeType: row.mimeType,
    size: row.size,
    checksum: row.checksum ?? undefined,
    etag: row.etag ?? undefined,
  }
}

export class FileResourceRepository implements IFileResourceRepository {
  constructor(private readonly db: SqliteDbExecutor) {}

  async create(data: ICreateFileResourceData): Promise<IFileResourceModel> {
    const timestamp = nowIso()
    const row = {
      id: crypto.randomUUID(),
      type: data.type,
      objectKey: data.objectKey,
      visibility: data.visibility,
      scene: data.scene,
      provider: data.provider,
      status: data.status,
      originalName: data.originalName,
      mimeType: data.mimeType,
      size: data.size,
      checksum: data.checksum ?? null,
      etag: data.etag ?? null,
      createdAt: timestamp,
      updatedAt: timestamp,
    }

    await this.db.insert(fileResources).values(row)
    return toFileResourceModel(row)
  }

  async get(id: string): Promise<IFileResourceModel | null> {
    const rows = await this.db.select().from(fileResources).where(eq(fileResources.id, id)).limit(1)
    return rows[0] ? toFileResourceModel(rows[0]) : null
  }

  async findByObjectKey(objectKey: string): Promise<IFileResourceModel | null> {
    const rows = await this.db
      .select()
      .from(fileResources)
      .where(eq(fileResources.objectKey, objectKey))
      .limit(1)
    return rows[0] ? toFileResourceModel(rows[0]) : null
  }

  async findByChecksum(checksum: string): Promise<IFileResourceModel | null> {
    const rows = await this.db
      .select()
      .from(fileResources)
      .where(eq(fileResources.checksum, checksum))
      .limit(1)
    return rows[0] ? toFileResourceModel(rows[0]) : null
  }
}
