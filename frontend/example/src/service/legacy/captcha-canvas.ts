export interface ICaptchaCanvasResult {
  key: string
  image: string
}

/** 将画布导出为 data URL（默认 PNG，与 `<img src>` / 现有验证码字段兼容） */
export function canvasToDataUrl(
  canvas: HTMLCanvasElement,
  type: 'image/png' | 'image/jpeg' = 'image/png',
  encoderOptions?: number,
): string {
  return canvas.toDataURL(type, encoderOptions)
}

function assertBrowserCanvas(): void {
  if (typeof document === 'undefined') {
    throw new Error('验证码需要在浏览器环境中生成')
  }
}

function randomDigitKey(length: number): string {
  const buf = new Uint32Array(length)
  crypto.getRandomValues(buf)
  let out = ''
  for (let i = 0; i < length; i++) {
    out += String(buf[i]! % 10)
  }
  return out
}

/** 在离屏 canvas 上绘制验证码文本，返回画布实例（可再交给 {@link canvasToDataUrl}） */
export function renderCaptchaCanvas(
  key: string,
  options?: { width?: number; height?: number },
): HTMLCanvasElement {
  assertBrowserCanvas()

  const logicalW = options?.width ?? 120
  const logicalH = options?.height ?? 40
  const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1

  const canvas = document.createElement('canvas')
  canvas.width = Math.floor(logicalW * dpr)
  canvas.height = Math.floor(logicalH * dpr)

  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('无法创建验证码画布')
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.fillStyle = '#f3f4f6'
  ctx.fillRect(0, 0, logicalW, logicalH)

  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = `rgba(80,80,100,${0.12 + Math.random() * 0.22})`
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(Math.random() * logicalW, Math.random() * logicalH)
    ctx.lineTo(Math.random() * logicalW, Math.random() * logicalH)
    ctx.stroke()
  }

  for (let i = 0; i < 28; i++) {
    ctx.fillStyle = `rgba(55,65,81,${0.15 + Math.random() * 0.35})`
    ctx.fillRect(Math.random() * logicalW, Math.random() * logicalH, 1, 1)
  }

  ctx.font = 'bold 22px system-ui, -apple-system, BlinkMacSystemFont, sans-serif'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#111827'
  const metrics = ctx.measureText(key)
  const x = (logicalW - metrics.width) / 2
  const y = logicalH / 2
  ctx.fillText(key, x, y)

  return canvas
}

/** 生成随机数字验证码并导出 PNG data URL */
export function createCanvasCaptcha(digitLength = 4): ICaptchaCanvasResult {
  const key = randomDigitKey(digitLength)
  const canvas = renderCaptchaCanvas(key)
  return { key, image: canvasToDataUrl(canvas, 'image/png') }
}
