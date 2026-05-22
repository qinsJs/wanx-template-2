import type { Database } from "./database"
import { initFileResourceStore } from "./legacy/file-resource"
import { initTokenStore } from "./legacy/token"
import { initUserStore } from "./model/user"

export function initStores(db: Database): void {
    initFileResourceStore(db)
    initUserStore(db)
    initTokenStore(db)
}
