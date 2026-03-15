import { useState, useEffect } from 'react'

export function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setHidden(true)
          setTimeout(onComplete, 500)
          return 100
        }
        return prev + 2
      })
    }, 30)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div className={`preloader${hidden ? ' preloader--hidden' : ''}`}>
      <div className="preloader__text">로딩중...</div>
      <div className="preloader__bar">
        <div className="preloader__fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="preloader__percent">{progress}%</div>
    </div>
  )
}
