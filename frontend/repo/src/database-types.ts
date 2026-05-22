
import type { DBSchema } from "idb"

import { STORE_FILE_RESOURCE_NAME, STORE_TOKEN_NAME, STORE_USER_NAME } from "./database-config"


import type { IFileResourceStoreSchema } from "./legacy/file-resource/store"
import type { ITokenStoreSchema } from "./legacy/token/store"
import type { IUserStoreSchema } from "./model/user/store"


export interface DatabaseSchema extends DBSchema {
    [STORE_FILE_RESOURCE_NAME]: IFileResourceStoreSchema
    [STORE_TOKEN_NAME]: ITokenStoreSchema
    [STORE_USER_NAME]: IUserStoreSchema
}
