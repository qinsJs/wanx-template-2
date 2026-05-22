/** 模拟异步延迟（演示 / 调试） */
export function waitSomeTime(ms: number = 1000): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
}
