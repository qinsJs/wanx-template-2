function padZero(num: number) {
  return num.toString().padStart(2, '0')
}

export function formatToYYYYMMDD(time: Date) {
  return time.getFullYear() + '-' + padZero(time.getMonth() + 1) + '-' + padZero(time.getDate())
}

export function formatToYYYYMMDDHHMMSS(time: Date) {
  return (
    time.getFullYear() +
    '-' +
    padZero(time.getMonth() + 1) +
    '-' +
    padZero(time.getDate()) +
    ' ' +
    padZero(time.getHours()) +
    ':' +
    padZero(time.getMinutes()) +
    ':' +
    padZero(time.getSeconds())
  )
}

/**
 * 友好时间显示：三天内显示今天/昨天/前天+时分，一年内显示月日(几月前)，超过一年显示月日(几年前)
 */
export function formatFriendlyTime(time: Date | string | number, baseTime?: Date | string | number): string {
  const target = typeof time === 'object' && time instanceof Date ? time : new Date(time)
  const base = baseTime
    ? typeof baseTime === 'object' && baseTime instanceof Date
      ? baseTime
      : new Date(baseTime)
    : new Date()

  const targetDay = new Date(target.getFullYear(), target.getMonth(), target.getDate())
  const baseDay = new Date(base.getFullYear(), base.getMonth(), base.getDate())
  const daysDiff = Math.floor((baseDay.getTime() - targetDay.getTime()) / (24 * 60 * 60 * 1000))
  const timeStr = padZero(target.getHours()) + ':' + padZero(target.getMinutes())

  if (daysDiff === 0) return `今天 ${timeStr}`
  if (daysDiff === 1) return `昨天 ${timeStr}`
  if (daysDiff === 2) return `前天 ${timeStr}`

  const monthDay = `${target.getMonth() + 1}月${target.getDate()}日`
  const monthsDiff = Math.floor(
    (base.getFullYear() - target.getFullYear()) * 12 + (base.getMonth() - target.getMonth())
  )
  const yearsDiff = base.getFullYear() - target.getFullYear()

  if (yearsDiff >= 1) return `${monthDay} (${yearsDiff}年前)`
  if (monthsDiff < 1) return `${monthDay} (本月)`
  return `${monthDay} (${monthsDiff}个月前)`
}
