import { HTTP_STATUS, RESP_CODE } from 'contracts'
import { AppError } from './app-error.js'

export const appError = {
  badRequest: (message: string = RESP_CODE.PARAM_ERROR.message) =>
    new AppError(RESP_CODE.PARAM_ERROR, message, HTTP_STATUS.BAD_REQUEST),

  unauthorized: (message: string = RESP_CODE.UNAUTHORIZED.message) =>
    new AppError(RESP_CODE.UNAUTHORIZED, message, HTTP_STATUS.UNAUTHORIZED),

  notFound: (message: string = RESP_CODE.NOT_FOUND.message) =>
    new AppError(RESP_CODE.NOT_FOUND, message, HTTP_STATUS.NOT_FOUND),

  internal: (message: string = RESP_CODE.INTERNAL_ERROR.message) =>
    new AppError(RESP_CODE.INTERNAL_ERROR, message, HTTP_STATUS.INTERNAL_SERVER_ERROR),

  auth: {
    invalidCaptcha: (message: string = RESP_CODE.AUTH_INVALID_CAPTCHA.message) =>
      new AppError(RESP_CODE.AUTH_INVALID_CAPTCHA, message, HTTP_STATUS.BAD_REQUEST),

    loginFailed: (message: string = RESP_CODE.AUTH_LOGIN_FAILED.message) =>
      new AppError(RESP_CODE.AUTH_LOGIN_FAILED, message, HTTP_STATUS.UNAUTHORIZED),

    accountExists: (message: string = RESP_CODE.AUTH_ACCOUNT_EXISTS.message) =>
      new AppError(RESP_CODE.AUTH_ACCOUNT_EXISTS, message, HTTP_STATUS.CONFLICT),
  },

  captcha: {
    invalid: (message: string = RESP_CODE.AUTH_INVALID_CAPTCHA.message) =>
      new AppError(RESP_CODE.AUTH_INVALID_CAPTCHA, message, HTTP_STATUS.BAD_REQUEST),
  },
} as const
