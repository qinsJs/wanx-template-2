<script setup lang="ts">
import { computed, ref } from "vue";
import { useThemePro, type ThemeMode } from "app-base/composables";

defineOptions({
  name: "SwitchThemeButton",
});

export type SwitchThemeTooltipPlacement = "top" | "bottom" | "left" | "right";

const props = withDefaults(
  defineProps<{
    /** 图标边长（px） */
    size?: number;
    /** 是否禁用 */
    disabled?: boolean;
    /**
     * 为 true 时在浅/深/系统之间循环（toggleTheme）；为 false 时仅在浅/深间切换（toggleLightDark）。
     */
    includeSystem?: boolean;
    /** 仅 `includeSystem` 为 true 时生效，默认与 useThemePro 一致：light → dark → system */
    sequence?: ThemeMode[];
    /** hover 时背景色，任意合法 CSS 颜色 */
    hoverBackground?: string;
    /** 为 true 时关闭 hover 背景效果 */
    disableHoverBackground?: boolean;
    /** 为 true 时在鼠标悬停时显示当前主题状态提示 */
    showTitle?: boolean;
    /** 提示相对按钮的方位 */
    tooltipPlacement?: SwitchThemeTooltipPlacement;
  }>(),
  {
    size: 22,
    disabled: false,
    includeSystem: true,
    sequence: undefined,
    hoverBackground: undefined,
    disableHoverBackground: false,
    showTitle: true,
    tooltipPlacement: "top",
  },
);

/** 入口需已执行 initThemePro()；此处关闭 autoInit 避免重复注册监听。 */
const theme = useThemePro({ autoInit: false });

const hovered = ref(false);

const isDark = computed(() => theme.isDark.value);

const themeMode = computed(() => theme.mode.value);

/** 三态循环下，aria 描述「下一次将切到的模式」 */
const tripleAriaByCurrent: Record<ThemeMode, string> = {
  light: "切换到深色模式",
  dark: "切换到跟随系统",
  system: "切换到浅色模式",
};

const ariaLabel = computed(() => {
  if (!props.includeSystem) {
    return isDark.value ? "切换到浅色模式" : "切换到深色模式";
  }
  return tripleAriaByCurrent[themeMode.value];
});

/** 气泡文案：当前主题状态 */
const statusLabel = computed(() => {
  if (!props.includeSystem) {
    return isDark.value ? "当前为深色模式" : "当前为浅色模式";
  }
  if (themeMode.value === "light") {
    return "当前为浅色模式";
  }
  if (themeMode.value === "dark") {
    return "当前为深色模式";
  }
  return isDark.value ? "跟随系统，当前界面为深色" : "跟随系统，当前界面为浅色";
});

const tooltipVisible = computed(
  () => props.showTitle && !props.disabled && hovered.value,
);

function onHostEnter() {
  if (!props.showTitle || props.disabled) return;
  hovered.value = true;
}

function onHostLeave() {
  hovered.value = false;
}

/** 图标：不含 system 时看解析结果；含 system 时看存储的 mode */
const iconKind = computed<"sun" | "moon" | "system">(() => {
  if (!props.includeSystem) {
    return isDark.value ? "sun" : "moon";
  }
  if (themeMode.value === "light") return "sun";
  if (themeMode.value === "dark") return "moon";
  return "system";
});

const buttonStyle = computed(() => ({
  "--switch-theme-hover-bg":
    props.disableHoverBackground
      ? "transparent"
      : (props.hoverBackground ?? "rgba(128, 128, 128, 0.15)"),
}));

function onClick() {
  if (props.disabled) return;
  if (!props.includeSystem) {
    theme.toggleLightDark();
  } else {
    theme.toggleTheme(props.sequence);
  }
}
</script>

<template>
  <div
    class="switch-theme-tooltip-host"
    @mouseenter="onHostEnter"
    @mouseleave="onHostLeave"
  >
    <button
      type="button"
      class="switch-theme-btn"
      :class="{ 'switch-theme-btn--disabled': disabled }"
      :style="buttonStyle"
      :disabled="disabled"
      :aria-label="ariaLabel"
      @click="onClick"
    >
      <span
        class="switch-theme-btn__icon"
        :style="{ width: `${size}px`, height: `${size}px` }"
      >
        <svg
          v-if="iconKind === 'sun'"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m19.07 4.93-1.41 1.41" />
          <path d="m6.34 17.66-1.41 1.41" />
        </svg>
        <svg
          v-else-if="iconKind === 'moon'"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <path d="M8 21h8" />
          <path d="M12 17v4" />
        </svg>
      </span>
    </button>

    <Transition name="switch-theme-tip">
      <div
        v-if="tooltipVisible"
        class="switch-theme-tooltip"
        :class="`switch-theme-tooltip--${tooltipPlacement}`"
        role="tooltip"
      >
        {{ statusLabel }}
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.switch-theme-tooltip-host {
  position: relative;
  display: inline-flex;
  vertical-align: middle;
}

.switch-theme-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  margin: 0;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  line-height: 0;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    transform 0.15s ease;
}

.switch-theme-btn:hover:not(:disabled) {
  background-color: var(--switch-theme-hover-bg);
}

.switch-theme-btn:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
  opacity: 0.9;
}

.switch-theme-btn:active:not(:disabled) {
  transform: scale(0.94);
}

.switch-theme-btn--disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.switch-theme-btn__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.switch-theme-btn__icon svg {
  width: 100%;
  height: 100%;
}

/* ---------- 自定义 tooltip ---------- */
.switch-theme-tooltip {
  --switch-theme-tooltip-gap: 8px;
  position: absolute;
  z-index: 200;
  min-width: 148px;
  max-width: min(260px, 70vw);
  padding: 6px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  text-align: center;
  white-space: normal;
  pointer-events: none;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.18);
  background: rgba(15, 23, 42, 0.92);
  color: #f8fafc;
}

.switch-theme-tooltip--top {
  left: 50%;
  bottom: calc(100% + var(--switch-theme-tooltip-gap));
  transform: translateX(-50%);
}

.switch-theme-tooltip--bottom {
  left: 50%;
  top: calc(100% + var(--switch-theme-tooltip-gap));
  transform: translateX(-50%);
}

.switch-theme-tooltip--left {
  right: calc(100% + var(--switch-theme-tooltip-gap));
  top: 50%;
  transform: translateY(-50%);
}

.switch-theme-tooltip--right {
  left: calc(100% + var(--switch-theme-tooltip-gap));
  top: 50%;
  transform: translateY(-50%);
}

html.dark .switch-theme-tooltip {
  background: rgba(248, 250, 252, 0.96);
  color: #0f172a;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
}

.switch-theme-tip-enter-active,
.switch-theme-tip-leave-active {
  transition: opacity 0.12s ease;
}

.switch-theme-tip-enter-from,
.switch-theme-tip-leave-to {
  opacity: 0;
}
</style>
