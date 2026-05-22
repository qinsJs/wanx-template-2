import axios from 'axios'
import type { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios'

// ----------------------------------------------------------------------------
//                       类型定义
// ----------------------------------------------------------------------------

export interface IConfig_HttpClient extends AxiosRequestConfig { }

export interface IHooks_HttpClient<Res = any> {
    beforeReq(config: IConfig_HttpClient): Promise<IConfig_HttpClient>
    dontConnect(res: Res, config: IConfig_HttpClient): Promise<any>
    onResponse(res: Res, config: IConfig_HttpClient): Promise<any>
}

interface IHttpClient {
    setHooks(hook: IHooks_HttpClient): void
    request<T>(conf: IConfig_HttpClient): Promise<T>
}

// ----------------------------------------------------------------------------
//                      请求核心（Axios 二次封装）
// ----------------------------------------------------------------------------

export type IParam_HttpClientRequest = IConfig_HttpClient & {
    beforeReq?(config: IConfig_HttpClient): Promise<IConfig_HttpClient>
    dontConnect?(res: AxiosError, config: IConfig_HttpClient): Promise<any>
    onResponse?(res: AxiosResponse, config: IConfig_HttpClient): Promise<any>
}

export class HttpClient implements IHttpClient {
    hooks: IHooks_HttpClient
    constructor(hooks: IHooks_HttpClient) {
        this.hooks = hooks
    }

    setHooks(hook: IHooks_HttpClient) {
        this.hooks = hook
    }

    async request<T>(conf: IParam_HttpClientRequest): Promise<T> {
        const merged: IHooks_HttpClient = {
            ...this.hooks,
            ...(conf.beforeReq && { beforeReq: conf.beforeReq }),
            ...(conf.dontConnect && { dontConnect: conf.dontConnect }),
            ...(conf.onResponse && { onResponse: conf.onResponse }),
        }
        const { beforeReq, dontConnect, onResponse } = merged
        if (!beforeReq || !dontConnect || !onResponse) {
            throw new Error('HttpClient: hooks 必须提供 beforeReq、dontConnect、onResponse')
        }

        const config = await beforeReq(conf)

        const client = axios.create()
        client.interceptors.response.use(
            (res: AxiosResponse) => onResponse(res, config),
            (err: AxiosError) => {
                if (err.response) {
                    return onResponse(err.response, config)
                }
                return dontConnect(err, config)
            },
        )

        return client.request(config)
    }
}