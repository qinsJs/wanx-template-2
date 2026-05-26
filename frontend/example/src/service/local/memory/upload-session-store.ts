export interface LocalUploadSession {
  objectKey: string
  filename: string
  mimeType: string
  size: number
}

const sessions = new Map<string, LocalUploadSession>()

export function saveLocalUploadSession(uploadId: string, session: LocalUploadSession): void {
  sessions.set(uploadId, session)
}

export function getLocalUploadSession(uploadId: string): LocalUploadSession | null {
  return sessions.get(uploadId) ?? null
}

export function deleteLocalUploadSession(uploadId: string): void {
  sessions.delete(uploadId)
}

export function clearLocalUploadSessions(): void {
  sessions.clear()
}
