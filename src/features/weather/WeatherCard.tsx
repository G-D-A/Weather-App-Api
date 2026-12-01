import { useAppSelector } from '../../app/hooks'

export default function WeatherCard() {
  const { data, status, error } = useAppSelector((s) => s.weather)

  if (status === 'idle') return <p className="hint">Найдите город, чтобы увидеть погоду</p>
  if (status === 'loading') return <p className="hint">Загрузка…</p>
  if (status === 'failed') return <p className="error">{error}</p>
  if (!data) return null

  return (
    <div className="card">
      <h2>
        {data.city}, {data.country}
      </h2>
      <div className="main">
        <img
          src={`https://openweathermap.org/img/wn/${data.icon}@2x.png`}
          alt={data.description}
        />
        <span className="temp">{data.temp}°</span>
      </div>
      <p className="desc">{data.description}</p>
      <ul className="details">
        <li>Ощущается: {data.feelsLike}°</li>
        <li>Влажность: {data.humidity}%</li>
        <li>Ветер: {data.windSpeed} м/с</li>
      </ul>
    </div>
  )
}
