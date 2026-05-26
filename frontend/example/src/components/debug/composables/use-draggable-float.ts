import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  clampFloatPosition,
  DRAG_THRESHOLD,
  getPanelPlacement,
  loadFloatPosition,
  saveFloatPosition,
  type FloatPosition,
} from '../lib/persistence'

interface UseDraggableFloatOptions {
  onClick?: () => void
}

export function useDraggableFloat(options: UseDraggableFloatOptions = {}) {
  const position = ref<FloatPosition>(loadFloatPosition())
  const dragging = ref(false)
  const hovered = ref(false)
  const windowSize = ref({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  let pointerId: number | null = null
  let startPointer = { x: 0, y: 0 }
  let startPosition = { x: 0, y: 0 }
  let moved = false

  const panelPlacement = computed(() => {
    void windowSize.value
    return getPanelPlacement(position.value)
  })

  function onPointerDown(event: PointerEvent) {
    if (event.button !== 0) {
      return
    }

    pointerId = event.pointerId
    moved = false
    dragging.value = true
    startPointer = { x: event.clientX, y: event.clientY }
    startPosition = { ...position.value }

    ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  }

  function onPointerMove(event: PointerEvent) {
    if (pointerId !== event.pointerId) {
      return
    }

    const deltaX = event.clientX - startPointer.x
    const deltaY = event.clientY - startPointer.y

    if (!moved && Math.hypot(deltaX, deltaY) < DRAG_THRESHOLD) {
      return
    }

    moved = true
    position.value = clampFloatPosition(startPosition.x + deltaX, startPosition.y + deltaY)
  }

  function finishPointer(event: PointerEvent) {
    if (pointerId !== event.pointerId) {
      return
    }

    ;(event.currentTarget as HTMLElement).releasePointerCapture(event.pointerId)
    pointerId = null
    dragging.value = false

    if (moved) {
      saveFloatPosition(position.value)
      return
    }

    options.onClick?.()
  }

  function onWindowResize() {
    windowSize.value = {
      width: window.innerWidth,
      height: window.innerHeight,
    }
    position.value = clampFloatPosition(position.value.x, position.value.y)
  }

  onMounted(() => {
    window.addEventListener('resize', onWindowResize)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', onWindowResize)
  })

  return {
    position,
    dragging,
    hovered,
    panelPlacement,
    onPointerDown,
    onPointerMove,
    onPointerUp: finishPointer,
    onPointerCancel: finishPointer,
    onPointerEnter: () => {
      hovered.value = true
    },
    onPointerLeave: () => {
      hovered.value = false
    },
  }
}
