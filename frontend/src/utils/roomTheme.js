/**
 * Consistent per-room visual identity, driven by CSS variables defined
 * in index.css (--color-room-a / -b / -c). Rooms beyond the first three
 * (in case the backend ever adds one) fall back to the Room A palette.
 */

const THEMES = [
  { accent: 'var(--color-room-a)', soft: 'var(--color-room-a-soft)', label: 'Room A' },
  { accent: 'var(--color-room-b)', soft: 'var(--color-room-b-soft)', label: 'Room B' },
  { accent: 'var(--color-room-c)', soft: 'var(--color-room-c-soft)', label: 'Room C' },
]

export function getRoomTheme(room, index = 0) {
  const name = room?.name || ''
  const letterMatch = name.match(/Room\s+([A-C])/i)
  if (letterMatch) {
    const idx = letterMatch[1].toUpperCase().charCodeAt(0) - 65
    if (THEMES[idx]) return THEMES[idx]
  }
  return THEMES[index % THEMES.length]
}
