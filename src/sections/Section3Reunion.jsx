import { useRef } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { TypeWriter } from '../components/TypeWriter'

export default function Section3Reunion() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef)

  return (
    <section ref={sectionRef} className="section" style={{ height: '300vh', background: 'linear-gradient(to bottom, #16213e, #3498db)' }}>
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 2rem',
      }}>
        {progress > 0.02 && progress < 0.2 && (
          <div style={{ position: 'absolute', fontSize: '2rem', left: `${(progress - 0.02) / 0.18 * 100}%`, top: '30%' }}>✈️</div>
        )}
        <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <TypeWriter text="몇 년이 흘렀다." progress={progress} startAt={0.05} endAt={0.15} />
          <TypeWriter text="미국에서 돌아온 나는, 다시 준오 옆에 있었다." progress={progress} startAt={0.18} endAt={0.35} />
          {progress > 0.35 && (
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '2rem', opacity: Math.min(1, (progress - 0.35) * 5) }}>
              <img src="/junoh/images/20211029_191015.webp" alt="둘이 식당에서" style={{ maxWidth: '45%', borderRadius: '8px' }} />
              <img src="/junoh/images/IMG_1886.webp" alt="당구장" style={{ maxWidth: '45%', borderRadius: '8px', transform: `rotate(${Math.min(0, (0.45 - progress) * 20)}deg)` }} />
            </div>
          )}
          <TypeWriter text="같이 밥 먹고, 같이 당구 치고." progress={progress} startAt={0.5} endAt={0.65} />
          <TypeWriter text="...아, 이거 동거 아닌가?" progress={progress} startAt={0.7} endAt={0.82} />
          {progress > 0.85 && (
            <div style={{
              marginTop: '1.5rem', background: '#fff', color: '#333', padding: '16px 24px', borderRadius: '8px',
              border: '2px solid #f39c12', animation: 'fadeInUp 0.5s ease', fontSize: '1.1rem', fontWeight: 600,
            }}>
              ⚠️ 동거 시작
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
