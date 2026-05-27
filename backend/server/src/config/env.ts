import 'dotenv/config'

function readString(key: string): string | undefined {
  const value = process.env[key]
  return value && value.trim() ? value.trim() : undefined
}

function readNumber(key: string): number | undefined {
  const value = readString(key)
  if (!value) return undefined
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : undefined
}

function readBoolean(key: string, defaultValue: boolean): boolean {
  const value = readString(key)
  if (value === undefined) return defaultValue
  if (value === 'true' || value === '1') return true
  if (value === 'false' || value === '0') return false
  return defaultValue
}

export const env = {
  appName: readString('APP_NAME'),
  isProd: readBoolean('IS_PROD', true),
  serverPort: readNumber('SERVER_PORT'),
  corsOrigins: readString('CORS_ORIGINS'),

  dbDriver: readString('DB_DRIVER'),
  databaseUrl: readString('DATABASE_URL'),
  sqliteFile: readString('SQLITE_FILE'),

  redisUrl: readString('REDIS_URL'),
  redisHost: readString('REDIS_HOST'),
  redisPort: readNumber('REDIS_PORT'),
  redisUsername: readString('REDIS_USERNAME'),
  redisPassword: readString('REDIS_PASSWORD'),
  redisDatabase: readNumber('REDIS_DATABASE'),

  fileResourceDriver: readString('FILE_RESOURCE_DRIVER'),
  localFileStorageBasePath: readString('LOCAL_FILE_STORAGE_BASE_PATH'),
  localFileStorageUploadDomain: readString('LOCAL_FILE_STORAGE_UPLOAD_DOMAIN'),
  localFileStorageResourcePrefix: readString('LOCAL_FILE_STORAGE_RESOURCE_PREFIX'),

  publicUploadPrefix: readString('PUBLIC_UPLOAD_PREFIX'),
  privateUploadPrefix: readString('PRIVATE_UPLOAD_PREFIX'),

  aliossAccessKeyId: readString('ALIOSS_ACCESS_KEY_ID'),
  aliossAccessKeySecret: readString('ALIOSS_ACCESS_KEY_SECRET'),
  aliossPublicBucket: readString('ALIOSS_PUBLIC_BUCKET'),
  aliossPublicEndpoint: readString('ALIOSS_PUBLIC_ENDPOINT'),
  aliossPublicCdnDomain: readString('ALIOSS_PUBLIC_CDN_DOMAIN'),
  aliossPrivateBucket: readString('ALIOSS_PRIVATE_BUCKET'),
  aliossPrivateEndpoint: readString('ALIOSS_PRIVATE_ENDPOINT'),
  aliossPrivateCdnDomain: readString('ALIOSS_PRIVATE_CDN_DOMAIN'),
  aliossPrivateCdnAuthKey: readString('ALIOSS_PRIVATE_CDN_AUTH_KEY'),
} as const
