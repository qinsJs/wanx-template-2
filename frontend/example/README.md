# Wanx Example

用于测试 `@wanx/web` 组件与 `contracts` API 的前端演示项目。

## Service 模式

通过 `.env` 中的 `VITE_SERVICE_MODE` 切换：

| 模式 | 说明 |
|------|------|
| `local` | 使用 `frontend-repo`（IndexedDB）本地 mock |
| `http` | 请求 backend server API |

```env
VITE_SERVICE_MODE=local
VITE_API_BASE_URL=http://127.0.0.1:52611/api
```

修改模式后需重启 dev server。

## 开发

```bash
# 根目录
pnpm install

# local 模式（默认）
cd frontend/example
pnpm dev

# http 模式：复制 .env.example 并改为 VITE_SERVICE_MODE=http，同时启动 backend server
```

## 目录

```
src/service/
├── index.ts              # getAppService()，按 env 切换实现
├── config.ts
├── types.ts
├── http/
│   ├── index.ts
│   ├── http-service.ts   # HTTP API 实现
│   └── create-http-client.ts
├── local/
│   ├── index.ts
│   ├── local-service.ts  # IndexedDB mock（frontend-repo）
│   └── captcha-session-store.ts
└── legacy/               # 验证码 canvas 等辅助
```

业务页面只依赖 `getAppService()`，不感知底层是 HTTP 还是 local。
