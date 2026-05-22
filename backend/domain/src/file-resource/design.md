```mermaid
flowchart TD
    FE[Frontend] -->|1. createUploadToken| API[FileResourceAction.createUploadToken]

    API --> CheckHash{检查 sha256 是否已存在}

    CheckHash -->|已存在| Exists[返回已有 FileResource]
    CheckHash -->|不存在| GenKey[生成 objectKey]

    GenKey --> Driver[StorageDriver.createUploadToken]
    Driver --> SaveSession[Redis 保存 UploadSession]
    SaveSession --> ReturnToken[返回 Frontend 上传所需数据]

    ReturnToken --> FEUpload[Frontend 使用 UploadToken 直传]
    FEUpload --> UploadResult{上传结果}

    UploadResult -->|失败| Failed[前端提示失败]
    UploadResult -->|成功| Complete[FileResourceAction.completeUpload]

    Complete --> LoadSession[Redis 读取 UploadSession]
    LoadSession --> HeadObject[StorageDriver.headObject 校验 object]
    HeadObject --> CreateFile[FileResourceRepository.create]
    CreateFile --> DeleteSession[Redis 删除 UploadSession]
    DeleteSession --> Done[返回 FileResource]
```

```mermaid
sequenceDiagram
    participant FE as Frontend
    participant API as FileResource API
    participant Redis
    participant OSS as StorageDriver/OSS
    participant DB as FileResourceRepository

    FE->>API: createUploadToken(filename, size, mimeType, sha256)
    API->>DB: findBySha256(sha256)
    alt 文件存在
        API-->>FE: return existing FileResource
    else 需要上传
        API->>OSS: createUploadToken(objectKey, mimeType, size)
        API->>Redis: save UploadSession
        API-->>FE: return UploadSession + UploadToken
        FE->>OSS: upload file directly
        OSS-->>FE: upload success
        FE->>API: completeUpload(uploadId)
        API->>Redis: load UploadSession
        API->>OSS: headObject(objectKey)
        API->>DB: create FileResource
        API->>Redis: delete UploadSession
        API-->>FE: return FileResource
    end
```

UploadSession 把“上传行为”与“文件资源”解耦

UploadSession 本质是一次临时上传

为什么需要 UploadSession？

- 用户拿到 token 并不上传
- 上传并不一定成功
- completeUpload 时无法验证用户信息
- 没有生命周期，token 会一直有效
