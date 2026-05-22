import { computed, readonly, ref, watch, type WatchStopHandle } from "vue";

export type ThemeMode = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

interface ThemeProOptions {
  storageKey?: string;
  darkClass?: string;
  target?: HTMLElement;
  autoInit?: boolean;
}

const DEFAULT_STORAGE_KEY = "spa-theme";
const DEFAULT_DARK_CLASS = "dark";
const DEFAULT_SEQUENCE: ThemeMode[] = ["light", "dark", "system"];

const isClient =
  typeof window !== "undefined" && typeof document !== "undefined";

// ----------------------------------------------------------
// 模块级单例状态（所有调用共享）
// ----------------------------------------------------------
const mode = ref<ThemeMode>("system");
const initialized = ref(false);
/**
 * prefersDark 用于存储“系统主题”是否为 dark
 */
const prefersDark = ref(false);
const target = ref<HTMLElement | null>(null);

/**
 * resolvedTheme 只有 light 和 dark
 */
const resolvedTheme = computed<ResolvedTheme>(() => {
  if (mode.value === "system") {
    return prefersDark.value ? "dark" : "light";
  }
  return mode.value;
});

const isDark = computed(() => resolvedTheme.value === "dark");

let storageKey = DEFAULT_STORAGE_KEY;
let darkClass = DEFAULT_DARK_CLASS;
/**
 * mediaQuery 用于监听系统主题变化
 */
let mediaQuery: MediaQueryList | null = null;
let removeMediaListener: (() => void) | null = null;
let stopPersistMode: WatchStopHandle | null = null;
let effectsStarted = false;

function isThemeMode(value: string | null): value is ThemeMode {
  return value === "light" || value === "dark" || value === "system";
}

function ensureMediaQuery() {
  if (!isClient || mediaQuery) {
    return;
  }
  mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  prefersDark.value = mediaQuery.matches;
}

export function applyTheme() {
  if (!isClient) {
    return;
  }
  const host = target.value ?? document.documentElement;
  host.classList.toggle(darkClass, resolvedTheme.value === "dark");
}

function startEffects() {
  if (!isClient || effectsStarted) {
    return;
  }
  effectsStarted = true;

  stopPersistMode = watch(mode, (value) => {
    localStorage.setItem(storageKey, value);
  });

  ensureMediaQuery();
  if (!mediaQuery) {
    return;
  }

  const onSystemThemeChange = (event: MediaQueryListEvent) => {
    prefersDark.value = event.matches;
    if (mode.value === "system") {
      applyTheme();
    }
  };

  mediaQuery.addEventListener("change", onSystemThemeChange);
  removeMediaListener = () => {
    mediaQuery?.removeEventListener("change", onSystemThemeChange);
  };
}

export function stopThemeEffects() {
  stopPersistMode?.();
  stopPersistMode = null;
  removeMediaListener?.();
  removeMediaListener = null;
  effectsStarted = false;
}

export function setThemeTarget(el: HTMLElement) {
  target.value = el;
  applyTheme();
}

export function setThemeMode(nextMode: ThemeMode) {
  mode.value = nextMode;
  applyTheme();
}

export function toggleTheme(sequence: ThemeMode[] = DEFAULT_SEQUENCE) {
  if (!sequence.length) {
    return;
  }
  const currentIndex = sequence.indexOf(mode.value);
  const nextIndex = (currentIndex + 1) % sequence.length;
  const nextMode = sequence[nextIndex];
  if (nextMode) {
    setThemeMode(nextMode);
  }
}

export function toggleLightDark() {
  setThemeMode(resolvedTheme.value === "dark" ? "light" : "dark");
}

/**
 * 建议放在 main.ts 中 mount 前执行
 */
export function initThemePro(options: ThemeProOptions = {}) {
  if (!isClient) {
    return;
  }

  storageKey = options.storageKey ?? storageKey;
  darkClass = options.darkClass ?? darkClass;

  if (options.target) {
    target.value = options.target;
  }

  ensureMediaQuery();

  if (!initialized.value) {
    const savedMode = localStorage.getItem(storageKey);
    if (isThemeMode(savedMode)) {
      mode.value = savedMode;
    }
    initialized.value = true;
  }

  startEffects();
  applyTheme();
}

const themeProApi = {
  mode: readonly(mode),
  resolvedTheme,
  isDark,
  initialized: readonly(initialized),
  init: initThemePro,
  applyTheme,
  setTarget: setThemeTarget,
  setMode: setThemeMode,
  toggleTheme,
  toggleLightDark,
  stopEffects: stopThemeEffects,
};


/**
 * 使用主题
 */
export function useThemePro(options: ThemeProOptions = { autoInit: true }) {
  if (options.autoInit !== false) {
    initThemePro(options);
  }
  return themeProApi;
}
