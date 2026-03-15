import { useEffect } from 'react'

export function Toast({ message, visible, duration = 2000, onClose }) {
  useEffect(() => {
    if (visible && onClose) {
      const timer = setTimeout(onClose, duration)
      return () => clearTimeout(timer)
    }
  }, [visible, duration, onClose])

  if (!visible) return null

  return (
    <div style={{
      position: 'fixed',
      bottom: '2rem',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'rgba(0,0,0,0.8)',
      color: '#fff',
      padding: '12px 24px',
      borderRadius: '24px',
      fontSize: '0.9rem',
      zIndex: 9998,
      animation: 'fadeInUp 0.3s ease',
    }}>
      {message}
    </div>
  )
}
