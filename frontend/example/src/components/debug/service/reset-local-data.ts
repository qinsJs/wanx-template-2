import { getAppService, getServiceMode } from '@/service'
import type { LocalService } from '@/service/local'

export async function resetLocalDemoData(): Promise<void> {
  if (getServiceMode() !== 'local') {
    throw new Error('仅 local 模式可清空本地数据')
  }

  const service = getAppService() as LocalService
  if (typeof service.resetDemoData !== 'function') {
    throw new Error('当前 service 不支持清空本地数据')
  }

  await service.resetDemoData()
}
