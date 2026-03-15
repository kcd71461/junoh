import { useRef, useState, useEffect } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { TypeWriter } from '../components/TypeWriter'
import { KakaoChat } from '../components/KakaoChat'
import { GlassBreak } from '../components/GlassBreak'
import { ParticleCanvas } from '../components/ParticleCanvas'
import { Toast } from '../components/Toast'
import { useAudioContext } from '../contexts/AudioContext'

export default function Section5Betrayal() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef)
  const [showToast, setShowToast] = useState(false)
  const { stopBgm } = useAudioContext()
  const glassActive = progress > 0.25 && progress < 0.6

  useEffect(() => {
    if (progress > 0.01 && progress < 0.05) stopBgm()
  }, [progress > 0.01])

  return (
    <section ref={sectionRef} className="section" style={{ height: '400vh', background: 'linear-gradient(to bottom, #2c3e50, #e94560)' }}>
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 2rem',
      }}>
        {progress < 0.4 && <KakaoChat messages={['창덕아', '나 결혼한다']} progress={progress} startAt={0.05} onClick={() => setShowToast(true)} />}
        <GlassBreak active={glassActive} />
        {progress > 0.3 && progress < 0.45 && (
          <p className="monologue" style={{ fontSize: 'var(--font-size-2xl)', marginTop: '2rem', animation: 'fadeIn 0.5s ease' }}>...뭐?</p>
        )}
        {progress > 0.4 && progress < 0.7 && (
          <div style={{ position: 'relative', marginTop: '1.5rem' }}>
            <img src="/junoh/images/20221217_152102.webp" alt="오사카성 셋이서" style={{ maxWidth: '280px', borderRadius: '8px', filter: 'grayscale(100%)', opacity: Math.min(1, (progress - 0.4) * 5) }} />
            {progress > 0.48 && (
              <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                <line x1="10%" y1="10%" x2="90%" y2="90%" stroke="#e94560" strokeWidth="3" opacity="0.7" />
                <line x1="90%" y1="10%" x2="10%" y2="90%" stroke="#e94560" strokeWidth="3" opacity="0.7" />
              </svg>
            )}
          </div>
        )}
        {progress > 0.55 && (
          <div style={{ textAlign: 'center', animation: progress > 0.55 && progress < 0.75 ? 'shake 0.15s infinite' : 'none' }}>
            <TypeWriter text="4년 동안 같이 살아놓고." progress={progress} startAt={0.55} endAt={0.62} />
            <TypeWriter text="밥도 같이 먹어놓고." progress={progress} startAt={0.63} endAt={0.68} />
            <TypeWriter text="당구도 같이 치어놓고." progress={progress} startAt={0.69} endAt={0.75} />
          </div>
        )}
        {progress > 0.78 && (
          <div style={{ textAlign: 'center' }}>
            <TypeWriter text="...서울월드컵경기장에 있던 그 여자, 김희래였다." progress={progress} startAt={0.78} endAt={0.92} />
            {progress > 0.88 && (
              <div style={{ position: 'relative', marginTop: '1.5rem' }}>
                <img src="/junoh/images/20241019_163828.webp" alt="경기장" style={{ maxWidth: '300px', borderRadius: '8px', filter: 'grayscale(80%)' }} />
                <ParticleCanvas mode="hearts" count={50} />
              </div>
            )}
          </div>
        )}
      </div>
      <Toast message="읽씹할 수 없습니다" visible={showToast} onClose={() => setShowToast(false)} />
    </section>
  )
}
