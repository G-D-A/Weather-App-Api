import { useAppSelector } from '../../app/hooks'
import { formatTemp } from './formatTemp'
import './WeatherCard.scss'

export default function WeatherCard() {
  const { data, status, error } = useAppSelector((s) => s.weather)
  const unit = useAppSelector((s) => s.settings.unit)

  if (status === 'idle') return <p className="hint">Найдите город, чтобы увидеть погоду</p>
  if (status === 'loading') return <div className="spinner" role="status" aria-label="Загрузка" />
  if (status === 'failed') return <p className="error">{error}</p>
  if (!data) return null

  return (
    // key restarts the entrance animation for every new city
    <div className="card" key={`${data.city}-${data.temp}`}>
      <h2>
        {data.city}, {data.country}
      </h2>
      <div className="main">
        <img
          src={`https://openweathermap.org/img/wn/${data.icon}@4x.png`}
          alt={data.description}
        />
        <span className="temp">{formatTemp(data.temp, unit)}°</span>
      </div>
      <p className="desc">{data.description}</p>
      <ul className="details">
        <li>Ощущается<strong>{formatTemp(data.feelsLike, unit)}°</strong></li>
        <li>Влажность<strong>{data.humidity}%</strong></li>
        <li>Ветер<strong>{data.windSpeed} м/с</strong></li>
      </ul>
    </div>
  )
}
