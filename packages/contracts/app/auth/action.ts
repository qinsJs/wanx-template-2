import type { ILoginByAccountInput, ILoginOutput, IRegisterByAccountInput } from './dto.js'

export interface IAuthAction {
  /** 账号密码登录，创建单 token session。 */
  loginByAccount(data: ILoginByAccountInput): Promise<ILoginOutput>

  /** 注册并直接创建单 token session。 */
  registerByAccount(data: IRegisterByAccountInput): Promise<ILoginOutput>

  /** 登出当前 token。 */
  logout(token: string): Promise<null>
}
