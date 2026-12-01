import SearchForm from './features/weather/SearchForm'
import WeatherCard from './features/weather/WeatherCard'
import HistoryList from './features/history/HistoryList'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <h1>Погода</h1>
      <SearchForm />
      <HistoryList />
      <WeatherCard />
    </div>
  )
}
