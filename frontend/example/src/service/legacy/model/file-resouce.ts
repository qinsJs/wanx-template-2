import {
    createFileResourceByBlob,
    createFileResourceUrl,
    type FileResourceType,
    type IFileResourceModel,
} from "repo"


/**
 * 文件资源
 */
export interface IFileResourceItem {
    id: string
    url: string
    type: FileResourceType
}


export function modelFileResource2Entity(model: IFileResourceModel): IFileResourceItem {
    return {
        id: model.id,
        url: createFileResourceUrl(model),
        type: model.type,
    }
}

/**
 * find model by id from models
 * 
 * @param models 数据源
 */
export function findModelByIdFromModels(entityFileResourceId: string, models: IFileResourceModel[]): IFileResourceModel | null {

    for (const model of models) {
        if (model.id === entityFileResourceId) {
            return model
        }
    }

    return null
}


/**
 * File 新文件直接上传到 IndexedDB
 * FileResourceEntity 需要通过 models 进行查找
 * 
 * @param models 数据源
 */
export function handleFileResourceByModels(source: IFileResourceItem | File | null, models: IFileResourceModel[]): IFileResourceModel | null {
    if (!source) {
        return null
    }

    if (isFile(source)) {
        return createFileResourceByBlob('image', source)
    }


    for (const model of models) {
        if (model.id === source.id) {
            return model
        }
    }

    return null
}

export function isFile(source: unknown): source is File {
    return source instanceof File
}
