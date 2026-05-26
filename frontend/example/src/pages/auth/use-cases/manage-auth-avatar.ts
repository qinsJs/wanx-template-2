import type { AuthPageState } from '../state'

export function clearAuthAvatarPreview(state: AuthPageState): void {
  if (state.avatarPreviewUrl.value.startsWith('blob:')) {
    URL.revokeObjectURL(state.avatarPreviewUrl.value)
  }

  state.avatarPreviewUrl.value = ''
  state.avatarFile.value = null
}

export function setAuthAvatarFile(state: AuthPageState, file: File): void {
  clearAuthAvatarPreview(state)
  state.avatarFile.value = file
  state.avatarPreviewUrl.value = URL.createObjectURL(file)
}
