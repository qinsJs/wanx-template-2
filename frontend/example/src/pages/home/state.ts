import { inject, provide, ref, type InjectionKey, type Ref } from 'vue'

export interface HomePageState {
  loading: Ref<boolean>
  avatarUrl: Ref<string>
}

const HOME_PAGE_STATE_KEY: InjectionKey<HomePageState> = Symbol('home-page-state')

export function createHomePageState(): HomePageState {
  return {
    loading: ref(false),
    avatarUrl: ref(''),
  }
}

export function provideHomePageState(state: HomePageState): void {
  provide(HOME_PAGE_STATE_KEY, state)
}

export function useHomePageState(): HomePageState {
  const state = inject(HOME_PAGE_STATE_KEY)
  if (!state) {
    throw new Error('HomePageState 未提供，请确保在 HomePage 中调用 provideHomePageState')
  }
  return state
}
