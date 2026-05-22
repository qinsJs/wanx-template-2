<script setup lang="ts">
interface ITextButtonProps {
  /** 按钮类型，影响语义与样式 */
  type?: "default" | "primary" | "danger";
  /** 是否禁用 */
  disabled?: boolean;
}

const props = withDefaults(defineProps<ITextButtonProps>(), {
  type: "default",
  disabled: false,
});

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

function handleClick(e: MouseEvent) {
  if (props.disabled) return;
  emit("click", e);
}
</script>

<template>
  <button
    type="button"
    class="text-button"
    :class="[`text-button--${type}`, { 'text-button--disabled': disabled }]"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<style scoped>
.text-button {
  padding: 0.35em 0.6em;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
  color: #5c6b7a;
  background: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition:
    color 0.2s,
    background-color 0.2s;
}

.text-button:hover:not(.text-button--disabled) {
  color: #3d4a54;
  background: rgba(0, 0, 0, 0.04);
}

.text-button:active:not(.text-button--disabled) {
  background: rgba(0, 0, 0, 0.06);
}

.text-button--primary {
  color: #4a6fa5;
}

.text-button--primary:hover:not(.text-button--disabled) {
  color: #3a5a8a;
  background: rgba(74, 111, 165, 0.08);
}

.text-button--primary:active:not(.text-button--disabled) {
  background: rgba(74, 111, 165, 0.12);
}

.text-button--danger {
  color: #c45c5c;
}

.text-button--danger:hover:not(.text-button--disabled) {
  color: #a84a4a;
  background: rgba(196, 92, 92, 0.08);
}

.text-button--danger:active:not(.text-button--disabled) {
  background: rgba(196, 92, 92, 0.12);
}

.text-button--disabled {
  color: #a8b3bd;
  cursor: not-allowed;
}

html.dark .text-button {
  color: #94a3b8;
}

html.dark .text-button:hover:not(.text-button--disabled) {
  color: #e2e8f0;
  background: rgba(255, 255, 255, 0.06);
}

html.dark .text-button:active:not(.text-button--disabled) {
  background: rgba(255, 255, 255, 0.1);
}

html.dark .text-button--primary {
  color: #93c5fd;
}

html.dark .text-button--primary:hover:not(.text-button--disabled) {
  color: #bfdbfe;
  background: rgba(96, 165, 250, 0.14);
}

html.dark .text-button--primary:active:not(.text-button--disabled) {
  background: rgba(96, 165, 250, 0.22);
}

html.dark .text-button--danger {
  color: #f87171;
}

html.dark .text-button--danger:hover:not(.text-button--disabled) {
  color: #fca5a5;
  background: rgba(248, 113, 113, 0.12);
}

html.dark .text-button--danger:active:not(.text-button--disabled) {
  background: rgba(248, 113, 113, 0.18);
}

html.dark .text-button--disabled {
  color: #64748b;
}
</style>
