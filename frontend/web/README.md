# @wanx/web

前端共享模块：组件、工具、HTTP、composables 等。

## 使用

在 app 的 `package.json` 中添加：

```json
{
  "dependencies": {
    "@wanx/web": "workspace:*"
  }
}
```

执行 `pnpm install` 后即可导入：

```ts
// 工具
import { isEmail } from '@wanx/web/util'

// 组件
import { TextButton } from '@wanx/web/components'

// 或全部
import { isEmail, TextButton } from '@wanx/web'
```

## 说明

- 直接导出源码（.ts / .vue），由各 app 的 Vite 在 build 时编译，无需预构建
- 新增共享内容：在 `src/` 下添加，并在对应 `index.ts` 中 export
