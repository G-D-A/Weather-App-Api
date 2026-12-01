export type WeatherTheme =
  | 'default'
  | 'clear-day'
  | 'clear-night'
  | 'clouds'
  | 'rain'
  | 'storm'
  | 'snow'
  | 'mist'

// OpenWeather icon codes: 01d = clear day, 01n = clear night, 02-04 = clouds,
// 09/10 = rain, 11 = thunderstorm, 13 = snow, 50 = mist
export function getWeatherTheme(icon?: string): WeatherTheme {
  if (!icon) return 'default'
  const code = icon.slice(0, 2)
  const night = icon.endsWith('n')

  if (code === '01') return night ? 'clear-night' : 'clear-day'
  if (['02', '03', '04'].includes(code)) return 'clouds'
  if (['09', '10'].includes(code)) return 'rain'
  if (code === '11') return 'storm'
  if (code === '13') return 'snow'
  if (code === '50') return 'mist'
  return 'default'
}
