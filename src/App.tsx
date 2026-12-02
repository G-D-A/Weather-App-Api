import { useAppSelector } from './app/hooks'
import SearchForm from './features/weather/SearchForm'
import WeatherCard from './features/weather/WeatherCard'
import HistoryList from './features/history/HistoryList'
import UnitToggle from './features/settings/UnitToggle'
import { getWeatherTheme } from './features/weather/weatherTheme'
import './App.scss'

export default function App() {
  // The page background reacts to the current weather
  const theme = useAppSelector((s) => getWeatherTheme(s.weather.data?.icon))

  return (
    <div className="page" data-theme={theme}>
      <div className="app">
        <h1>Погода</h1>
        <SearchForm />
        <UnitToggle />
        <HistoryList />
        <WeatherCard />
      </div>
    </div>
  )
}
