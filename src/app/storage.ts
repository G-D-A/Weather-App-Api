const KEY = 'weather-history'

// Read history on startup. Any error (no data, broken JSON) → empty list.
export function loadHistory(): string[] {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) && parsed.every((c) => typeof c === 'string') ? parsed : []
  } catch {
    return []
  }
}

export function saveHistory(cities: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(cities))
  } catch {
    // localStorage may be unavailable (private mode, quota exceeded) — silently skip
  }
}
