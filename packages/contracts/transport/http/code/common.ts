export const COMMON_RESP_CODE = {
  OK: {
    code: 'OK',
    message: 'ok',
  },
  PARAM_ERROR: {
    code: 'PARAM_ERROR',
    message: '参数错误',
  },
  UNAUTHORIZED: {
    code: 'UNAUTHORIZED',
    message: '未登录或登录已失效',
  },
  NOT_FOUND: {
    code: 'NOT_FOUND',
    message: '资源不存在',
  },
  INTERNAL_ERROR: {
    code: 'INTERNAL_ERROR',
    message: '服务器错误',
  },
} as const
