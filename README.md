# wanx-template-2

基于 pnpm workspace 的全栈项目模板：Hono 后端 + Vue 示例前端，支持 PostgreSQL / SQLite、Redis、本地或阿里云 OSS 文件存储。

## 快速开始

```bash
pnpm install

# 复制并编辑后端环境变量（见下方清单）
cp backend/server/.env.example backend/server/.env

# 若使用 PostgreSQL，按需配置 backend/drizzle-pg/.env 并执行迁移
# pnpm --filter drizzle-pg db:push

# 终端 1：后端
pnpm api

# 终端 2：前端
pnpm dev
```

默认端口：前端 `52610`，后端 `52611`（前端 `/api` 代理到后端）。

---

## 复制为新项目时的修改清单

从本模板 fork / copy 后，按优先级逐项替换项目专属配置。

### 必改

| 位置 | 说明 |
|------|------|
| `backend/server/.env` → `APP_NAME` | 项目代号。用于 Redis key 前缀、存储路径前缀（未单独配置时）等 |
| `backend/server/.env` → 数据库 | `DB_DRIVER`（`pg` / `sqlite`）、`DATABASE_URL` 或 `SQLITE_FILE` |
| `backend/server/.env` → Redis | `REDIS_URL` 或 `REDIS_HOST` / `REDIS_PORT` 等 |
| `backend/server/.env` → 文件存储 | `FILE_RESOURCE_DRIVER`（`local` / `alioss`）；OSS 模式需填写 `ALIOSS_*` 凭证与 bucket |
| `backend/server/.env` → 存储前缀 | `PUBLIC_UPLOAD_PREFIX`、`PRIVATE_UPLOAD_PREFIX`（留空则回退 `APP_NAME`）；local / alioss 共用 |
| `frontend/example/.env` | `VITE_SERVICE_MODE`（`http` / `local`）、`VITE_API_BASE_URL` |
| `frontend/example/vite.config.ts` | `server.port`、proxy `target` 与后端 `SERVER_PORT` 保持一致 |

### 建议改

| 位置 | 说明 |
|------|------|
| `frontend/example/src/stores/stable/auth.ts` | `JWT_SAVE_KEY`（localStorage token 键名，避免多项目冲突） |
| `frontend/example/src/components/debug/lib/constants.ts` | `DEBUG_STORAGE_KEYS` 前缀（调试面板 localStorage 键名） |

### 可选

| 位置 | 说明 |
|------|------|
| 根目录 `package.json` → `name` | monorepo 名称 |
| `backend/drizzle-pg/.env` | Drizzle 迁移工具用的 `DATABASE_URL`（可与 server 相同） |
| `backend/server/.env` → `IS_PROD` | 本地开发设为 `false` 以放行内网 CORS |
| `backend/server/.env` → local 存储 | `LOCAL_FILE_STORAGE_BASE_PATH`（Docker 建议配置）、`LOCAL_FILE_STORAGE_UPLOAD_DOMAIN`、`LOCAL_FILE_STORAGE_RESOURCE_PREFIX` |

---

## 目录结构（简要）

```
backend/
  server/          # Hono API 服务
  domain/          # 领域模型与契约
  drizzle-pg/      # PostgreSQL schema 与迁移
  drizzle-sqlite/  # SQLite schema 与迁移
frontend/
  example/         # Vue 3 示例应用
  web/             # 其他前端包（如有）
```

## 存储路径约定

无论 `local` 还是 `alioss`，文件物理路径均遵循：

- 公开资源：`{publicUploadPrefix}/open/{scene}/{date}/{uuid}.ext`
- 私有资源：`{privateUploadPrefix}/protect/{scene}/{date}/{uuid}.ext`

其中 `publicUploadPrefix` / `privateUploadPrefix` 来自环境变量，未配置时使用 `APP_NAME`。数据库与 API 中的 `objectKey` 仍为 `{scene}/{date}/{uuid}.ext`（不含前缀），由存储驱动在读写时拼接。

### local 存储 URL

仅以下 env 影响 local 对外 URL 与落盘；留空时由系统按内置规则处理：

| 变量 | 作用 | 留空时 |
|------|------|--------|
| `LOCAL_FILE_STORAGE_BASE_PATH` | 文件落盘根目录 | `./uploads` |
| `LOCAL_FILE_STORAGE_UPLOAD_DOMAIN` | 上传 URL 的域名前缀 | `http://127.0.0.1:{SERVER_PORT}` |
| `LOCAL_FILE_STORAGE_RESOURCE_PREFIX` | 资源访问前缀（openresty / nginx） | Node 挂载 `GET /api/storage/files/...` |

Docker 部署 local 存储时，建议将 `LOCAL_FILE_STORAGE_BASE_PATH` 设为 volume 挂载的绝对路径（如 `/data/uploads`），并与 openresty `alias` 保持一致。

响应 URL 规则：

- **上传**：`{uploadDomain}{apiPrefix}/storage/objects/{objectKey}`
- **访问（有 resourcePrefix）**：`{resourcePrefix}/{uploadDir}/{objectKey}`，Node 不挂载读文件
- **访问（无 resourcePrefix）**：`{uploadDomain}{apiPrefix}/storage/files/{uploadDir}/{objectKey}`，Node fallback 读盘

## 环境变量参考

完整示例见 [`backend/server/.env.example`](backend/server/.env.example)。
