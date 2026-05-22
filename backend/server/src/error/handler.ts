import type { Context } from 'hono'
import { HTTP_STATUS, nok } from 'contracts'
import { AppError } from './app-error.js'
import { appError } from './factory.js'

export function handleAppError(error: Error, c: Context) {
  if (error instanceof AppError) {
    return c.json(nok(error.descriptor, error.message, error.data), error.status)
  }

  console.error(error)

  const fallback = appError.internal()
  return c.json(nok(fallback.descriptor, fallback.message, fallback.data), HTTP_STATUS.INTERNAL_SERVER_ERROR)
}
