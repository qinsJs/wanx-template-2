import type {
  completeUpload,
  createUploadToken,
  getFileResource,
} from 'contracts'

export interface FileResourceUseCases {
  createUploadToken: createUploadToken
  completeUpload: completeUpload
  getFileResource: getFileResource
}

export interface FileResourceModuleDeps {
  fileResourceRepo: import('@wanx/domain').IFileResourceRepository
  uploadSessionStore: import('@wanx/domain').IUploadSessionStore
  storageDriver: import('@wanx/domain').IStorageDriver
  maxUploadSize: number
  uploadSessionTtlSeconds: number
}
