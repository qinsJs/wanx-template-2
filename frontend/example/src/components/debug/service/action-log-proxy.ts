import { pushActionLog } from './action-log'

export interface ActionLogProxyOptions {
  name?: string
}

function isPromiseLike<T>(value: T | Promise<T>): value is Promise<T> {
  return typeof (value as Promise<T>)?.then === 'function'
}

export function createActionLogProxy<T extends object>(
  target: T,
  options: ActionLogProxyOptions = {},
): T {
  const serviceName = options.name || target.constructor.name || 'LocalService'

  return new Proxy(target, {
    get(source, property, receiver) {
      const value = Reflect.get(source, property, receiver)

      if (typeof property !== 'string' || typeof value !== 'function') {
        return value
      }

      return (...args: unknown[]) => {
        const actionName = `${serviceName}.${property}`

        pushActionLog(actionName, 'call', { args })

        try {
          const result = value.apply(source, args) as unknown

          if (isPromiseLike(result)) {
            return result.then(
              (data) => {
                pushActionLog(actionName, 'return', data)
                return data
              },
              (error) => {
                pushActionLog(actionName, 'error', error)
                throw error
              },
            )
          }

          pushActionLog(actionName, 'return', result)
          return result
        } catch (error) {
          pushActionLog(actionName, 'error', error)
          throw error
        }
      }
    },
  })
}
