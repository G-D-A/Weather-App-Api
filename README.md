# Weather App

A small weather app built to practice **React** and **Redux Toolkit**. It fetches current weather from the [OpenWeather](https://openweathermap.org/api) API.

## Features

- Search weather by city name
- Loading and error states (unknown city, invalid API key)
- Search history (last 5 cities, click to search again, remove one or clear all)
- History persisted in `localStorage`

## Tech stack

- React 19 + TypeScript
- Vite
- Redux Toolkit (`createSlice`, `createAsyncThunk`) + React Redux

## Getting started

1. Get a free API key at [openweathermap.org](https://openweathermap.org/api) (it can take up to an hour to activate).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the example and put your key in it:
   ```bash
   cp .env.example .env
   ```
   ```
   VITE_OPENWEATHER_API_KEY=your_key_here
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
├── app/
│   ├── store.ts        # configureStore, preloaded history, localStorage sync
│   ├── hooks.ts        # typed useAppDispatch / useAppSelector
│   └── storage.ts      # localStorage load/save helpers
└── features/
    ├── weather/
    │   ├── weatherSlice.ts   # fetchWeather thunk (pending/fulfilled/rejected)
    │   ├── SearchForm.tsx    # dispatches fetchWeather
    │   └── WeatherCard.tsx   # renders weather by status
    └── history/
        ├── historySlice.ts   # reacts to fetchWeather.fulfilled
        └── HistoryList.tsx   # recent searches
```

## How the data flows

```
SearchForm → dispatch(fetchWeather) → weatherSlice → store → WeatherCard
                                          └─ historySlice (extraReducers) → HistoryList
```

## Roadmap

- 5-day forecast
- °C / °F toggle
- Geolocation ("my location")
- `createSelector`, request cancellation, tests
