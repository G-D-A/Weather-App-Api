import { createSlice } from '@reduxjs/toolkit'

export type Unit = 'metric' | 'imperial' // metric = °C, imperial = °F

interface SettingsState {
  unit: Unit
}

const initialState: SettingsState = { unit: 'metric' }

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    toggleUnit(state) {
      state.unit = state.unit === 'metric' ? 'imperial' : 'metric'
    },
  },
})

export const { toggleUnit } = settingsSlice.actions
export default settingsSlice.reducer
