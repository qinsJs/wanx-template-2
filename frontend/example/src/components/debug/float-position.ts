const STORAGE_KEY = 'WANX-EXAMPLE-DEBUG-FLOAT-POSITION'
const TRIGGER_SIZE = 48
const DRAG_THRESHOLD = 4

export interface FloatPosition {
  x: number
  y: number
}

function getDefaultPosition(): FloatPosition {
  return {
    x: Math.max(0, window.innerWidth - 20 - TRIGGER_SIZE),
    y: Math.max(0, window.innerHeight - 20 - TRIGGER_SIZE),
  }
}

export function clampFloatPosition(x: number, y: number): FloatPosition {
  return {
    x: Math.min(Math.max(0, x), Math.max(0, window.innerWidth - TRIGGER_SIZE)),
    y: Math.min(Math.max(0, y), Math.max(0, window.innerHeight - TRIGGER_SIZE)),
  }
}

export function loadFloatPosition(): FloatPosition {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return getDefaultPosition()
    }

    const parsed = JSON.parse(raw) as Partial<FloatPosition>
    if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
      return clampFloatPosition(parsed.x, parsed.y)
    }
  } catch {
    // ignore invalid cache
  }

  return getDefaultPosition()
}

export function saveFloatPosition(position: FloatPosition): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(position))
}

export function getPanelPlacement(position: FloatPosition) {
  const panelWidth = Math.min(420, window.innerWidth - 40)

  return {
    openUp: position.y > window.innerHeight / 2,
    alignRight: position.x + panelWidth > window.innerWidth - 20,
  }
}

export { TRIGGER_SIZE, DRAG_THRESHOLD }
