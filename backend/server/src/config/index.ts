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

const name = 'wanx-template-2'

function normalizeStoragePrefix(prefix: string): string {
    return prefix.replace(/^\/+|\/+$/g, '')
}

const aliossUploadPrefix = normalizeStoragePrefix(env.aliossUploadPrefix ?? name)

function readExtraCorsOrigins(value: string | undefined): string[] {
    if (!value || value === 'false' || value === '0') {
        return []
    }

    return value.split(',').map((item) => item.trim()).filter(Boolean)
}

export const config = {
    /** 代号会影响 redis key 前缀 */
    name,
    isProd: env.isProd,
    server: {
        port: 52611,
        apiPrefix: '/api',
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
        maxUploadSize: 1024 * 1024 * 10, // 10MB
        uploadSessionTtlSeconds: 3600,
        alioss: {
            accessKeyId: env.aliossAccessKeyId,
            accessKeySecret: env.aliossAccessKeySecret,
            public: {
                uploadDir: `${aliossUploadPrefix}/open`,
                bucket: env.aliossPublicBucket,
                endpoint: env.aliossPublicEndpoint,
                cdnDomain: env.aliossPublicCdnDomain,
            },
            private: {
                uploadDir: `${aliossUploadPrefix}/protect`,
                bucket: env.aliossPrivateBucket,
                endpoint: env.aliossPrivateEndpoint,
                cdnDomain: env.aliossPrivateCdnDomain,
                cdnAuthKey: env.aliossPrivateCdnAuthKey,
            },

        },
        local: {
            basePath: './uploads',
            localFileStorageBaseUrl: env.localFileStorageBaseUrl ?? 'http://127.0.0.1:52611/api',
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

}