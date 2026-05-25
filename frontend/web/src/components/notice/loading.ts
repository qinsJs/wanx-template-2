import { createApp, ref, h } from 'vue'
import LoadingOverlay from './LoadingOverlay.vue'

let containerEl: HTMLDivElement | null = null
const count = ref(0)
const text = ref('')

function ensureMounted() {
  if (containerEl) return

  containerEl = document.createElement('div')
  document.body.appendChild(containerEl)

  const app = createApp({
    setup() {
      return () =>
        h(LoadingOverlay, {
          visible: count.value > 0,
          text: text.value || undefined,
        })
    },
  })

  app.mount(containerEl)
}

export interface WanxLoadingOptions {
  /** 提示文字，默认 "加载中..." */
  text?: string
}

export const WanxLoading = {
  /** 显示 loading，支持嵌套调用，需与 hide 成对使用 */
  show(options?: string | WanxLoadingOptions): void {
    ensureMounted()
    count.value++
    if (options != null) {
      text.value = typeof options === 'string' ? options : options.text ?? '加载中...'
    } else {
      text.value = '加载中...'
    }
  },

  /** 隐藏 loading，与 show 成对使用 */
  hide(): void {
    count.value = Math.max(0, count.value - 1)
  },
}

/** @deprecated Use `WanxLoading` instead. */
export const noticeLoading = WanxLoading
/** @deprecated Use `WanxLoading` instead. */
export const loading = WanxLoading

export default loading
