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
    <div className="countdown">
      <p className="countdown__number">{formatCountdown(dday)}</p>
      <p className="countdown__date">2026년 5월 23일 토요일 오후 2시 20분</p>
    </div>
  )
}
