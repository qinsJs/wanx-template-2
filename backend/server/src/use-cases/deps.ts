import type {
  IAuthSessionStore,
  IAuthUserRepository,
  IFileResourceRepository,
  IStorageDriver,
  IUploadSessionStore,
  IUserRepository,
} from '@wanx/domain'

export interface CaptchaVerifier {
  verify(key: string, code: string): Promise<void>
}

export interface AuthUseCaseDeps {
  authRepo: IAuthUserRepository
  sessionStore: IAuthSessionStore
  captcha: CaptchaVerifier
  sessionTtlSeconds: number
}

export interface UserUseCaseDeps {
  userRepo: IUserRepository
  authRepo: IAuthUserRepository
  currentUserId: string
}

export interface FileResourceUseCaseDeps {
  fileResourceRepo: IFileResourceRepository
  uploadSessionStore: IUploadSessionStore
  storageDriver: IStorageDriver
  uploadSessionTtlSeconds: number
}
