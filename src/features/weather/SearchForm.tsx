import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { fetchWeather } from './weatherSlice'
import Button from '../../components/Button'
import './SearchForm.scss'

export default function SearchForm() {
  const [city, setCity] = useState('')
  const dispatch = useAppDispatch()
  const loading = useAppSelector((s) => s.weather.status === 'loading')

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const value = city.trim()
    if (value) dispatch(fetchWeather(value))
  }

  return (
    <form className="search" onSubmit={onSubmit}>
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Введите город, например Киев"
      />
      <Button disabled={loading}>{loading ? '...' : 'Найти'}</Button>
    </form>
  )
}
