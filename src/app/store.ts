import { configureStore } from '@reduxjs/toolkit'
import weatherReducer from '../features/weather/weatherSlice'
import historyReducer from '../features/history/historySlice'
import settingsReducer from '../features/settings/settingsSlice'
import { loadHistory, saveHistory } from './storage'

export const store = configureStore({
  reducer: {
    weather: weatherReducer,
    history: historyReducer,
    settings: settingsReducer, 
  },
  // Initial history state comes from localStorage, the rest from the slices' initialState
  preloadedState: {
    history: { cities: loadHistory() },
  },
})

// After every store change, save history — but only if it actually changed
let prevCities = store.getState().history.cities
store.subscribe(() => {
  const cities = store.getState().history.cities
  if (cities !== prevCities) {
    prevCities = cities
    saveHistory(cities)
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
