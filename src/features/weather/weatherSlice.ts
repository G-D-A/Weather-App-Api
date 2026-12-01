import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY as string

export interface Weather {
  city: string
  country: string
  temp: number
  feelsLike: number
  humidity: number
  windSpeed: number
  description: string
  icon: string
}

interface WeatherState {
  data: Weather | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: WeatherState = {
  data: null,
  status: 'idle',
  error: null,
}

// Thunk: takes a city name, returns Weather.
// rejectWithValue lets us pass a readable message into the rejected action.
export const fetchWeather = createAsyncThunk< Weather, string, { rejectValue: string }>('weather/fetchWeather', async (city, { rejectWithValue }) => {
  const url =
    `https://api.openweathermap.org/data/2.5/weather` +
    `?q=${encodeURIComponent(city)}&units=metric&lang=ru&appid=${API_KEY}`

  const res = await fetch(url)

  if (!res.ok) {
    if (res.status === 404) return rejectWithValue('Город не найден')
    if (res.status === 401) return rejectWithValue('Неверный API-ключ (или он ещё не активирован)')
    return rejectWithValue(`Ошибка сервера: ${res.status}`)
  }

  const json = await res.json()
  return {
    city: json.name,
    country: json.sys.country,
    temp: Math.round(json.main.temp),
    feelsLike: Math.round(json.main.feels_like),
    humidity: json.main.humidity,
    windSpeed: json.wind.speed,
    description: json.weather[0].description,
    icon: json.weather[0].icon,
  }
})

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {},
  // extraReducers handles actions created outside the slice (our thunk)
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.data = action.payload
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? action.error.message ?? 'Неизвестная ошибка'
      })
  },
})

export default weatherSlice.reducer
