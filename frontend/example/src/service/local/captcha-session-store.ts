interface CaptchaSession {
  code: string
  expiresAt: number
}

const sessions = new Map<string, CaptchaSession>()

export function saveCaptchaSession(key: string, code: string, ttlMs: number): void {
  sessions.set(key, {
    code: code.toLowerCase(),
    expiresAt: Date.now() + ttlMs,
  })
}

export function verifyCaptchaSession(key: string, code: string): boolean {
  const session = sessions.get(key)
  if (!session || session.expiresAt <= Date.now()) {
    sessions.delete(key)
    return false
  }

  const valid = session.code === code.toLowerCase()
  if (valid) {
    sessions.delete(key)
  }
  return valid
}

export function clearCaptchaSessions(): void {
  sessions.clear()
}
