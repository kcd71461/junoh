import { useRef, useState, useCallback } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { TypeWriter } from '../components/TypeWriter'
import { Polaroid } from '../components/Polaroid'
import { EasterEgg } from '../components/EasterEgg'
import { Toast } from '../components/Toast'

export default function Section4Living() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef)
  const [shakeScreen, setShakeScreen] = useState(false)
  const [showToast, setShowToast] = useState(false)

  const handleEasterEgg = useCallback(() => {
    setShakeScreen(true)
    setShowToast(true)
    setTimeout(() => setShakeScreen(false), 500)
  }, [])

  return (
    <section ref={sectionRef} className="section" style={{ height: '500vh', background: 'linear-gradient(to bottom, #f39c12, #e94560)' }}>
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '0 2rem', animation: shakeScreen ? 'shake 0.1s infinite' : 'none',
      }}>
        {progress > 0.02 && progress < 0.12 && (
          <div style={{
            position: 'absolute', top: '10%', background: '#fff', color: '#e94560',
            padding: '8px 24px', borderRadius: '4px', fontWeight: 800, fontSize: '1.3rem',
            boxShadow: '3px 3px 0 #333', transform: 'rotate(-2deg)',
          }}>
            동거생활 하이라이트
          </div>
        )}
        {progress < 0.5 && (
          <div style={{ textAlign: 'center', color: '#333' }}>
            <TypeWriter text="함께 산 4년. 내가 가장 많이 본 건..." progress={progress} startAt={0.05} endAt={0.18} />
            <EasterEgg threshold={5} onTrigger={handleEasterEgg}>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                {progress > 0.18 && <Polaroid src="/junoh/images/IMG_0672.webp" alt="베개 안고 자는 모습" caption="월요일" rotation={-5} />}
                {progress > 0.25 && <Polaroid src="/junoh/images/20200429_211817.webp" alt="바닥에서 자는 모습" caption="화요일" rotation={3} />}
              </div>
            </EasterEgg>
            <TypeWriter text="...준오의 잠든 얼굴이었다." progress={progress} startAt={0.3} endAt={0.4} />
            <TypeWriter text="매일. 매일. 매일." progress={progress} startAt={0.42} endAt={0.48} />
          </div>
        )}
        {progress >= 0.5 && (
          <div style={{ textAlign: 'center', color: '#333', position: 'relative' }}>
            <TypeWriter text="그래도 가끔은 깨어있었다." progress={progress} startAt={0.5} endAt={0.58} />
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
              {progress > 0.58 && (
                <img src="/junoh/images/20221217_152102.webp" alt="오사카성" style={{
                  maxWidth: '45%', borderRadius: '8px',
                  transform: `perspective(800px) rotateY(${Math.max(0, (0.65 - progress) * 40)}deg)`,
                }} />
              )}
              {progress > 0.65 && (
                <div style={{ position: 'relative', maxWidth: '45%' }}>
                  <img src="/junoh/images/20241019_163828.webp" alt="서울월드컵경기장" style={{ width: '100%', borderRadius: '8px', opacity: Math.min(1, (progress - 0.65) * 5) }} />
                  {progress > 0.9 && (
                    <svg style={{ position: 'absolute', right: '15%', top: '10%', width: '60px', height: '60px' }}>
                      <circle cx="30" cy="30" r="25" fill="none" stroke="#e94560" strokeWidth="3" style={{ strokeDasharray: 157, strokeDashoffset: 157, animation: 'drawStroke 0.5s ease forwards' }} />
                    </svg>
                  )}
                </div>
              )}
            </div>
            <TypeWriter text="오사카도 갔고, 넥슨 아이콘매치도 봤고." progress={progress} startAt={0.7} endAt={0.8} />
            <TypeWriter text="...근데 서울월드컵경기장에서 옆에 왜 여자가 있지?" progress={progress} startAt={0.83} endAt={0.95} />
            {progress > 0.9 && (
              <div style={{ position: 'absolute', right: '10%', top: '30%', fontSize: '2rem', animation: 'fadeInUp 0.3s ease' }}>❓</div>
            )}
          </div>
        )}
      </div>
      <Toast message="그만 자!!!" visible={showToast} onClose={() => setShowToast(false)} />
    </section>
  )
}
