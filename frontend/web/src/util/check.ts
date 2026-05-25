


interface ICheckResult {
    valid: boolean
    message: string
}
type ICheckItem = [any, string]

export function chackFalsy(items: ICheckItem[]): ICheckResult {
    for (const [value, message] of items) {
        if (!value) {
            return { valid: false, message }
        }
    }
    return { valid: true, message: '' }

}