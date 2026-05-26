import { inject, provide, reactive, ref, type InjectionKey, type Ref } from 'vue'

export type AuthTab = 'login' | 'register'

export interface AuthFormState {
  account: string
  password: string
  nickname: string
  captchaKey: string
  captchaCode: string
}

export interface AuthPageState {
  loading: Ref<boolean>
  tab: Ref<AuthTab>
  captchaImage: Ref<string>
  avatarFile: Ref<File | null>
  avatarPreviewUrl: Ref<string>
  form: AuthFormState
}

const AUTH_PAGE_STATE_KEY: InjectionKey<AuthPageState> = Symbol('auth-page-state')

export function createAuthPageState(): AuthPageState {
  return {
    loading: ref(false),
    tab: ref('login'),
    captchaImage: ref(''),
    avatarFile: ref(null),
    avatarPreviewUrl: ref(''),
    form: reactive({
      account: 'demo',
      password: '123456',
      nickname: '演示用户',
      captchaKey: '',
      captchaCode: '',
    }),
  }
}

export function provideAuthPageState(state: AuthPageState): void {
  provide(AUTH_PAGE_STATE_KEY, state)
}

export function useAuthPageState(): AuthPageState {
  const state = inject(AUTH_PAGE_STATE_KEY)
  if (!state) {
    throw new Error('AuthPageState 未提供，请确保在 AuthPage 中调用 provideAuthPageState')
  }
  return state
}
