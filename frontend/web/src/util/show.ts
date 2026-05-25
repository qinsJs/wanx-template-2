import { WanxMessage } from '../components'

export function showError(msg: string) {
  WanxMessage.error(msg, { duration: 3000 })
}

export function showSuccess(msg: string) {
  WanxMessage.success(msg)
}

export function showInfo(msg: string) {
  WanxMessage.info(msg)
}
