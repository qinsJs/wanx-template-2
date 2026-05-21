export const AUTH_RESP_CODE = {
  AUTH_INVALID_CAPTCHA: {
    code: 'AUTH_INVALID_CAPTCHA',
    message: '验证码错误',
  },
  AUTH_LOGIN_FAILED: {
    code: 'AUTH_LOGIN_FAILED',
    message: '账号或密码错误',
  },
  AUTH_ACCOUNT_EXISTS: {
    code: 'AUTH_ACCOUNT_EXISTS',
    message: '账号已存在',
  },
} as const
