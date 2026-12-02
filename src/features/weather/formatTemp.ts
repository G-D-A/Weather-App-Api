import type { Unit } from '../settings/settingsSlice'

// The API data is stored in °C; convert only when displaying.
export function formatTemp(celsius: number, unit: Unit): number {
  return unit === 'metric' ? celsius : Math.round((celsius * 9) / 5 + 32)
}
