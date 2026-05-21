export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export interface IHttpRoute {
    path: string
    method: HttpMethod
}
