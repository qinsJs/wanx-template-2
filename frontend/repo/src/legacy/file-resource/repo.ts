import { getDatabase } from "../../database";
import type { Database } from "../../database";
import { STORE_FILE_RESOURCE_NAME } from "../../database-config";
import type { IFileResourceModel } from "./domain";

type FileResourceDatabaseGetter = () => Promise<Database>;

/**
 * FileResource 基础仓储。
 *
 * 数据存储在 IndexedDB 的 file-resource object store 中，model.id 作为主键。
 */
export class FileResourceRepo {
    constructor(
        private readonly getDb: FileResourceDatabaseGetter = () => getDatabase(),
    ) { }

    /**
     * 新增文件资源。
     *
     * 如果 id 已存在，IndexedDB 会抛出 ConstraintError。
     */
    async create(model: IFileResourceModel): Promise<IFileResourceModel> {
        const db = await this.getDb();
        await db.add(STORE_FILE_RESOURCE_NAME, model);
        return model;
    }

    /**
     * 根据 id 查询文件资源，不存在时返回 null。
     */
    async get(id: string): Promise<IFileResourceModel | null> {
        const db = await this.getDb();
        return (await db.get(STORE_FILE_RESOURCE_NAME, id)) ?? null;
    }

    /**
     * 查询全部文件资源。
     */
    async list(): Promise<IFileResourceModel[]> {
        const db = await this.getDb();
        return db.getAll(STORE_FILE_RESOURCE_NAME);
    }

    /**
     * 更新完整文件资源。
     *
     * 如果 id 不存在，返回 null，不会创建新记录。
     */
    async update(model: IFileResourceModel): Promise<IFileResourceModel | null> {
        const db = await this.getDb();
        const existing = await db.get(STORE_FILE_RESOURCE_NAME, model.id);

        if (!existing) {
            return null;
        }

        await db.put(STORE_FILE_RESOURCE_NAME, model);
        return model;
    }

    /**
     * 局部更新文件资源。
     *
     * 如果 id 不存在，返回 null。
     */
    async patch(
        id: string,
        partial: Partial<Omit<IFileResourceModel, "id" | "sourceType">>,
    ): Promise<IFileResourceModel | null> {
        const existing = await this.get(id);

        if (!existing) {
            return null;
        }

        return this.update({
            ...existing,
            ...partial,
            id,
        });
    }

    /**
     * 保存文件资源。
     *
     * 语义是 upsert：id 已存在则覆盖，不存在则新增。
     */
    async save(model: IFileResourceModel): Promise<IFileResourceModel> {
        const db = await this.getDb();
        await db.put(STORE_FILE_RESOURCE_NAME, model);
        return model;
    }

    /**
     * 删除指定文件资源。
     *
     * id 不存在时 IndexedDB 会静默完成。
     */
    async delete(id: string): Promise<void> {
        const db = await this.getDb();
        await db.delete(STORE_FILE_RESOURCE_NAME, id);
    }

    /**
     * 清空全部文件资源。
     */
    async clear(): Promise<void> {
        const db = await this.getDb();
        await db.clear(STORE_FILE_RESOURCE_NAME);
    }
}

export const fileResourceRepo = new FileResourceRepo();
