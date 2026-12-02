import { useAppDispatch, useAppSelector } from '../../app/hooks'
import Button from '../../components/Button'
import { toggleUnit } from './settingsSlice'

export default function UnitToggle() {
  const unit = useAppSelector((s) => s.settings.unit)
  const dispatch = useAppDispatch()

  return (
    <Button type="button" onClick={() => dispatch(toggleUnit())}>
      {unit === 'metric' ? '°C' : '°F'}
    </Button>
  )
}
