export { default as WanxMessageView } from './Message.vue'
export { default as WanxMessageContainer } from './MessageContainer.vue'
export type { MessageItem as WanxMessageItem } from './MessageContainer.vue'
export { default as WanxLoadingOverlay } from './LoadingOverlay.vue'

export { WanxMessage, noticeMessage, message, WanxMessage as default } from './message'
export type {
  MessageType,
  WanxMessageType,
  WanxMessageOptions,
} from './message'

export { WanxLoading, noticeLoading, loading } from './loading'
export type { WanxLoadingOptions } from './loading'

/** @deprecated Use `WanxMessageView` instead. */
export { default as Message } from './Message.vue'
/** @deprecated Use `WanxMessageContainer` instead. */
export { default as MessageContainer } from './MessageContainer.vue'
/** @deprecated Use `WanxMessageItem` instead. */
export type { MessageItem } from './MessageContainer.vue'
