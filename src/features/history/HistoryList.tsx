import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { fetchWeather } from '../weather/weatherSlice'
import { clearHistory, removeCity } from './historySlice'
import './HistoryList.scss'

export default function HistoryList() {
  const cities = useAppSelector((s) => s.history.cities)
  const dispatch = useAppDispatch()

  if (cities.length === 0) return null

  return (
    <div className="history">
      <div className="history-head">
        <span>Недавние</span>
        <button className="link" onClick={() => dispatch(clearHistory())}>
          Очистить
        </button>
      </div>
      <ul>
        {cities.map((city) => (
          <li key={city}>
            <button className="chip" onClick={() => dispatch(fetchWeather(city))}>
              {city}
            </button>
            <button
              className="chip-x"
              aria-label={`Удалить ${city}`}
              onClick={() => dispatch(removeCity(city))}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
