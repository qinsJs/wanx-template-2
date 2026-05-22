import type { Database } from "../../database"
import { STORE_FILE_RESOURCE_NAME } from "../../database-config"
import type { IFileResourceModel } from "./domain"

const INDEX_TYPE = "index-file-resource-by-type"
const INDEX_ORIGIN = "index-file-resource-by-origin"
const INDEX_SOURCE_TYPE = "index-file-resource-by-source-type"
const INDEX_CREATED_AT = "index-file-resource-by-created-at"

export interface IFileResourceStoreSchema {
    key: string
    value: IFileResourceModel
    indexes: {
        [INDEX_TYPE]: IFileResourceModel["type"]
        [INDEX_ORIGIN]: NonNullable<IFileResourceModel["origin"]>
        [INDEX_SOURCE_TYPE]: IFileResourceModel["sourceType"]
        [INDEX_CREATED_AT]: IFileResourceModel["createdAt"]
    }
}

// ******************************************************
// init
// ******************************************************

export function initFileResourceStore(db: Database): void {
    if (db.objectStoreNames.contains(STORE_FILE_RESOURCE_NAME)) {
        return
    }

    const store = db.createObjectStore(STORE_FILE_RESOURCE_NAME, {
        keyPath: "id",
    })

    store.createIndex(INDEX_TYPE, "type")
    store.createIndex(INDEX_ORIGIN, "origin")
    store.createIndex(INDEX_SOURCE_TYPE, "sourceType")
    store.createIndex(INDEX_CREATED_AT, "createdAt")
}
