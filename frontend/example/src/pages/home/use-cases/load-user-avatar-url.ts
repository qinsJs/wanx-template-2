import { resolveStorageRequestUrl } from '@/lib/resolve-storage-url'
import { getAppService } from '@/service'
import type { HomePageState } from '../state'

export async function loadUserAvatarUrl(
  state: HomePageState,
  resourceId: string,
): Promise<void> {
  if (state.avatarUrl.value.startsWith('blob:')) {
    URL.revokeObjectURL(state.avatarUrl.value)
  }

  if (!resourceId) {
    state.avatarUrl.value = ''
    return
  }

  const service = getAppService()
  const resource = await service.getFileResource({ id: resourceId })
  state.avatarUrl.value = resource?.url ? resolveStorageRequestUrl(resource.url) : ''
}

export function revokeHomeAvatarUrl(state: HomePageState): void {
  if (state.avatarUrl.value.startsWith('blob:')) {
    URL.revokeObjectURL(state.avatarUrl.value)
  }
}
