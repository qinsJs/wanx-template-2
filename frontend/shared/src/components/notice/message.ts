import { createApp, ref, h } from 'vue'
import MessageContainer from './MessageContainer.vue'

const DEFAULT_DURATION = 5000

export type MessageType = 'success' | 'error' | 'info' | 'warning'

let containerEl: HTMLDivElement | null = null
let api: { add: (item: { type: MessageType; content: string; duration: number }) => number } | null =
  null

function getContainer() {
  if (containerEl && api) return api

  containerEl = document.createElement('div')
  document.body.appendChild(containerEl)

  const list = ref<{ id: number; type: MessageType; content: string; duration: number }[]>([])
  let nextId = 0

  const remove = (id: number) => {
    list.value = list.value.filter((m) => m.id !== id)
  }

  const add = (item: { type: MessageType; content: string; duration: number }) => {
    const id = ++nextId
    list.value = [...list.value, { ...item, id }]
    return id
  }

  api = { add }

  const app = createApp({
    setup() {
      return () =>
        h(MessageContainer, {
          list: list.value,
          onRemove: remove,
        })
    },
  })

  app.mount(containerEl)
  return api
}

export interface WanxMessageOptions {
  /** 持续时间（毫秒），0 表示不自动关闭，默认 5000 */
  duration?: number
}

export type WanxMessageType = MessageType

function show(type: MessageType, content: string, duration: number = DEFAULT_DURATION): number {
  return getContainer().add({ type, content, duration })
}

function resolveDuration(durationOrOptions?: number | WanxMessageOptions): number {
  return typeof durationOrOptions === 'number'
    ? durationOrOptions
    : durationOrOptions?.duration ?? DEFAULT_DURATION
}

export const WanxMessage = {
  success(content: string, durationOrOptions?: number | WanxMessageOptions): number {
    return show('success', content, resolveDuration(durationOrOptions))
  },

  error(content: string, durationOrOptions?: number | WanxMessageOptions): number {
    return show('error', content, resolveDuration(durationOrOptions))
  },

  info(content: string, durationOrOptions?: number | WanxMessageOptions): number {
    return show('info', content, resolveDuration(durationOrOptions))
  },

  warning(content: string, durationOrOptions?: number | WanxMessageOptions): number {
    return show('warning', content, resolveDuration(durationOrOptions))
  },
}

/** @deprecated Use `WanxMessage` instead. */
export const noticeMessage = WanxMessage
/** @deprecated Use `WanxMessage` instead. */
export const message = WanxMessage

export default message
