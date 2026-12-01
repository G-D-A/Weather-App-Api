import { createSlice } from '@reduxjs/toolkit'
import { fetchWeather } from '../weather/weatherSlice'

const MAX_ITEMS = 5

interface HistoryState {
  cities: string[]
}

const initialState: HistoryState = { cities: [] }

const historySlice = createSlice({
  name: 'history',
  initialState,
  // reducers: the slice's own actions — action creators are generated automatically
  reducers: {
    removeCity(state, action: { payload: string }) {
      state.cities = state.cities.filter((c) => c !== action.payload)
    },
    clearHistory(state) {
      state.cities = []
    },
  },
  // extraReducers: react to an action from elsewhere — a successful weather fetch
  extraReducers: (builder) => {
    builder.addCase(fetchWeather.fulfilled, (state, action) => {
      const city = action.payload.city
      // remove the duplicate, put the city first, trim to MAX_ITEMS
      state.cities = [city, ...state.cities.filter((c) => c !== city)].slice(0, MAX_ITEMS)
    })
  },
})

export const { removeCity, clearHistory } = historySlice.actions
export default historySlice.reducer
