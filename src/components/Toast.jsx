import { useState, useEffect } from 'react'

export function Toast({ message, visible, duration = 2000, onClose }) {
  const [mounted, setMounted] = useState(false)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    if (visible) {
      setMounted(true)
      setExiting(false)
    } else if (mounted) {
      setExiting(true)
      const timer = setTimeout(() => {
        setMounted(false)
        setExiting(false)
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [visible])

  useEffect(() => {
    if (visible && onClose) {
      const timer = setTimeout(onClose, duration)
      return () => clearTimeout(timer)
    }
  }, [visible, duration, onClose])

  if (!mounted) return null

  return (
    <div className={`toast${exiting ? ' toast--exit' : ''}`}>
      {message}
    </div>
  )
}
