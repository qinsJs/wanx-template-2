import { fileResourceRepo, tokenRepo, userRepo } from 'frontend-repo'
import {
  clearCaptchaSessions,
  clearLocalUploadBlobs,
  clearLocalUploadSessions,
} from '../memory'

export async function resetDemoData(): Promise<void> {
  clearCaptchaSessions()
  clearLocalUploadSessions()
  clearLocalUploadBlobs()
  await fileResourceRepo.clear()
  await userRepo.clear()
  await tokenRepo.clear()
}
