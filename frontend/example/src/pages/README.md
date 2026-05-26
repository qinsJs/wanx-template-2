# Pages 目录约定

`src/pages` 存放路由级页面。每个页面是一个独立目录，按职责分层，避免巨石文件。

## 顶层结构

```
pages/
├── README.md           # 本文件
├── auth/               # 示例：登录 / 注册页
├── home/               # 示例：首页
└── components/         # （可选）多个页面共用的组件
```

全局基础组件放在 `src/components/`（如 debug 面板），不放这里。

## 单页目录结构

```
pages/<page>/
├── <Feature>Page.vue   # 页面入口（路由 component）
├── state.ts            # 页面状态 + provide / inject
├── use-cases/          # 业务行为（纯函数，可测）
├── view/               # 子 view（按需创建，非必须）
└── components/         # 页面内纯 UI 组件
```

**命名说明：** 入口使用 `<Feature>Page.vue`（如 `AuthPage.vue`），与 `view/` 下的 `XxxView.vue` 区分，避免歧义。

### 何时需要 `view/`

| 场景 | 做法 |
|------|------|
| 入口只做 provide / 生命周期，UI 较复杂 | 拆到 `view/` |
| 需要 state、store、use-cases 的子区域 | 放在 `view/` |
| 简单页面，入口即可承载布局 | 可不建 `view/` |

**原则：`view/` 只在需要时才存在，不为拆分而拆分。**

### 何时需要 `state/` 目录

| 场景 | 做法 |
|------|------|
| 状态类型 + create + provide/inject 能放在一个文件 | 用 `state.ts` |
| 状态模块明显变大、需多文件协作 | 再拆 `state/` 目录 |

**原则：简单状态优先单文件 `state.ts`。**

## 各层职责

### `<Feature>Page.vue`（入口）

- 创建页面 state，`provide` 给子树
- 页面级生命周期（`onMounted`、`watch`、`onBeforeUnmount`）
- **不**写复杂 UI，委托给 `view/` 或 `components/`

### `view/`（子 view）

- 可以使用 `useXxxPageState()`（inject）
- 可以使用 Pinia store（`useAuthStore` 等）
- 可以调用 `use-cases/`
- 负责把数据与事件桥接到纯组件

### `components/`（纯组件）

- **仅**通过 `props` 接收数据，通过 `emit` 抛出交互
- **禁止**使用页面 state（inject）
- **禁止**直接使用 Pinia store
- **禁止**直接调用 use-cases

```vue
<!-- ✅ 纯组件 -->
<script setup lang="ts">
defineProps<{ loading: boolean }>()
defineEmits<{ logout: [] }>()
</script>

<!-- ❌ 不应出现在 components/ -->
<script setup lang="ts">
import { useAuthPageState } from '../state'
import { useUserStore } from '@/stores'
</script>
```

### `use-cases/`

- 封装可复用的业务步骤（提交表单、登出、加载资源等）
- 接收显式依赖（state、store、service），便于测试
- 不依赖 Vue 组件实例

### `state.ts`

- 页面私有 reactive 状态
- `createXxxPageState()` / `provideXxxPageState()` / `useXxxPageState()`
- 仅在本页面模块内使用

## 组件放置规则

| 类型 | 位置 |
|------|------|
| 页面专属、纯 UI | `pages/<page>/components/` |
| 多个 page 共用 | `pages/components/` |
| 全局基础 / 工具 UI | `src/components/` |

## 数据流

```
<Feature>Page.vue
  ├─ createState + provide
  └─ view/
       ├─ useState / useStore / use-cases
       └─ components/（props ↓  emit ↑）
```

## 参考示例

### auth

```
auth/
├── AuthPage.vue            # 入口 + 页面布局
├── state.ts
├── use-cases/
├── view/
│   ├── AuthTabsView.vue    # state → AuthTabs
│   └── AuthFormView.vue    # state + store → 表单组件
└── components/
    ├── AuthTabs.vue
    ├── AuthAvatarField.vue
    └── AuthCaptchaField.vue
```

### home

```
home/
├── HomePage.vue            # 入口 + 页面布局
├── state.ts
├── use-cases/
├── view/
│   ├── ProfileView.vue
│   └── HomeActionsView.vue
└── components/
    ├── HomeHeader.vue
    ├── ProfileCard.vue
    └── HomeActions.vue
```

## 导出约定

- 页面目录对外默认只暴露入口 `*Page.vue`（由 router 引用）
- `use-cases/index.ts` 可聚合导出本页用例，供 `view/` 与入口使用
- 避免在 barrel 中 `export *`，优先显式列出公共 API
