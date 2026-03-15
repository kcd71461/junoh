import { useState, useEffect } from 'react'
import { getDday, formatCountdown } from '../../utils/date'
import { wedding } from '../../data/wedding'

export function CountdownTimer() {
  const [dday, setDday] = useState(() => getDday(wedding.date))
  useEffect(() => {
    const timer = setInterval(() => setDday(getDday(wedding.date)), 60000)
    return () => clearInterval(timer)
  }, [])
  return (
    <div style={{ textAlign: 'center', margin: '2rem 0' }}>
      <p style={{ fontSize: 'var(--font-size-xl)', fontWeight: 300, color: '#333' }}>{formatCountdown(dday)}</p>
      <p style={{ fontSize: '0.9rem', color: '#999', marginTop: '0.5rem' }}>2026년 5월 23일 토요일 오후 2시 20분</p>
    </div>
  )
}
