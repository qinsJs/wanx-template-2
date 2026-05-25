
export interface IServiceConfig {
    AUTH_USE_CAPTCHA: boolean
}

export interface ILegacyService {
    init(): Promise<void>
    getServiceConfig(): Promise<IServiceConfig>
}