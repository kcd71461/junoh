import { useState, useEffect } from 'react'

export function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 500)
          return 100
        }
        return prev + 2
      })
    }, 30)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div style={{
      position: 'fixed', inset: 0, background: '#1a1a2e',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 10000,
    }}>
      <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '1rem' }}>로딩중...</div>
      <div style={{ width: '200px', height: '2px', background: '#333', borderRadius: '1px', overflow: 'hidden' }}>
        <div style={{ width: `${progress}%`, height: '100%', background: '#f39c12', transition: 'width 0.1s' }} />
      </div>
      <div style={{ fontSize: '0.8rem', color: '#555', marginTop: '0.5rem' }}>{progress}%</div>
    </div>
  )
}
