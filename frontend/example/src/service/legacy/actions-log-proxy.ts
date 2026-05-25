export interface IActionLogOptions {
    name?: string
}

function isPromiseLike<T>(value: T | Promise<T>): value is Promise<T> {
    return typeof (value as Promise<T>)?.then === 'function'
}

export function createActionLogProxy<T extends object>(target: T, options: IActionLogOptions = {}): T {
    const serviceName = options.name || target.constructor.name || 'LocalService'

    return new Proxy(target, {
        get(source, property, receiver) {
            const value = Reflect.get(source, property, receiver)

            if (typeof property !== 'string' || typeof value !== 'function') {
                return value
            }

            return (...args: unknown[]) => {
                const actionName = `${serviceName}.${property}`

                console.log(`[action] ${actionName}`, {
                    args,
                })

                try {
                    const result = value.apply(source, args) as unknown

                    if (isPromiseLike(result)) {
                        return result.then(
                            (data) => {
                                console.log(`[action] ${actionName} return`, data)
                                return data
                            },
                            (error) => {
                                console.log(`[action] ${actionName} error`, error)
                                throw error
                            },
                        )
                    }

                    console.log(`[action] ${actionName} return`, result)
                    return result
                } catch (error) {
                    console.log(`[action] ${actionName} error`, error)
                    throw error
                }
            }
        },
    })
}
