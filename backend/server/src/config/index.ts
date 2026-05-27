import { env } from '#/config/env.js'

export type DatabaseDriver = 'sqlite' | 'pg'

function readDatabaseDriver(value: string | undefined): DatabaseDriver {
  if (value === 'sqlite' || value === 'pg') return value
  return 'pg'
}

export type FileResourceDriver = 'alioss' | 'local'

function readFileResourceDriver(value: string | undefined): FileResourceDriver {
  if (value === 'alioss' || value === 'local') return value
  return 'local'
}

function normalizeStoragePrefix(prefix: string): string {
  return prefix.replace(/^\/+|\/+$/g, '')
}

function resolveStoragePrefix(prefix: string | undefined, fallback: string): string {
  const value = prefix?.trim()
  return normalizeStoragePrefix(value || fallback)
}

function readExtraCorsOrigins(value: string | undefined): string[] {
  if (!value || value === 'false' || value === '0') {
    return []
  }

  return value.split(',').map((item) => item.trim()).filter(Boolean)
}

function readAppName(): string {
  if (!env.appName) {
    throw new Error('Missing APP_NAME in .env')
  }
  return env.appName
}

const appName = readAppName()
const serverPort = env.serverPort ?? 52611
const apiPrefix = '/api'
const publicUploadPrefix = resolveStoragePrefix(env.publicUploadPrefix, appName)
const privateUploadPrefix = resolveStoragePrefix(env.privateUploadPrefix, appName)
const publicUploadDir = `${publicUploadPrefix}/open`
const privateUploadDir = `${privateUploadPrefix}/protect`

export const config = {
  app: {
    name: appName,
  },
  isProd: env.isProd,
  server: {
    port: serverPort,
    apiPrefix,
    corsExtraOrigins: readExtraCorsOrigins(env.corsOrigins),
  },
  redis: {
    url: env.redisUrl,
    socket: {
      host: env.redisHost ?? '127.0.0.1',
      port: env.redisPort ?? 6379,
    },
    username: env.redisUsername,
    password: env.redisPassword,
    database: env.redisDatabase ?? 0,
  },
  database: {
    driver: readDatabaseDriver(env.dbDriver),
    pg: {
      url: env.databaseUrl,
    },
    sqlite: {
      file: env.sqliteFile ?? './db.sqlite',
    },
  },
  fileResource: {
    driver: readFileResourceDriver(env.fileResourceDriver),
    maxUploadSize: 1024 * 1024 * 10,
    uploadSessionTtlSeconds: 3600,
    publicUploadPrefix,
    privateUploadPrefix,
    alioss: {
      accessKeyId: env.aliossAccessKeyId,
      accessKeySecret: env.aliossAccessKeySecret,
      public: {
        uploadDir: publicUploadDir,
        bucket: env.aliossPublicBucket,
        endpoint: env.aliossPublicEndpoint,
        cdnDomain: env.aliossPublicCdnDomain,
      },
      private: {
        uploadDir: privateUploadDir,
        bucket: env.aliossPrivateBucket,
        endpoint: env.aliossPrivateEndpoint,
        cdnDomain: env.aliossPrivateCdnDomain,
        cdnAuthKey: env.aliossPrivateCdnAuthKey,
      },
    },
    local: {
      basePath: env.localFileStorageBasePath ?? './uploads',
      uploadDomain: env.localFileStorageUploadDomain,
      resourcePrefix: env.localFileStorageResourcePrefix,
      serverPort,
      apiPrefix,
      public: {
        uploadDir: publicUploadDir,
      },
      private: {
        uploadDir: privateUploadDir,
      },
    },
  },
  captcha: {
    ttlSeconds: 300,
    size: 4,
    noise: 3,
  },
  auth: {
    sessionTtlSeconds: 60 * 60 * 24 * 7,
  },
} as const
