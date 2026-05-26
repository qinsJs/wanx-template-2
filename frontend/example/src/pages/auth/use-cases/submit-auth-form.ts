import { handleMyError } from '@wanx/web/error'
import type { AuthFormDeps } from './auth-form-deps'
import { submitLoginForm } from './submit-login-form'
import { submitRegisterForm } from './submit-register-form'

export async function submitAuthFormWithRecovery(deps: AuthFormDeps): Promise<void> {
  try {
    if (deps.state.tab.value === 'login') {
      await submitLoginForm(deps)
      return
    }

    await submitRegisterForm(deps)
  } catch (error) {
    handleMyError(error)
  }
}

export type { AuthFormDeps } from './auth-form-deps'
