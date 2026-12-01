import type { ButtonHTMLAttributes } from 'react'
import './Button.scss'

// Reusable button: accepts every native <button> prop (disabled, onClick, type, ...)
export default function Button({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`btn ${className}`.trim()} {...props} />
}
