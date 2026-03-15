import { useRef } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { TypeWriter } from '../components/TypeWriter'

export default function Section3Reunion() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef)

  return (
    <section ref={sectionRef} className="section" style={{ height: '300vh', background: 'linear-gradient(to bottom, var(--blue-1), var(--blue-3))' }}>
      <div className="section__sticky">
        {progress > 0.02 && progress < 0.2 && (
          <div style={{ position: 'absolute', fontSize: '2rem', left: `${(progress - 0.02) / 0.18 * 100}%`, top: '30%' }}>✈️</div>
        )}
        <div className="section__content">
          <TypeWriter text="몇 년이 흘렀다." progress={progress} startAt={0.05} endAt={0.15} />
          <TypeWriter text="미국에서 돌아온 준오는, 다시 내 옆에 있었다." progress={progress} startAt={0.18} endAt={0.35} />
          {progress > 0.35 && (
            <div style={{ display: 'flex', gap: 'var(--sp-md)', justifyContent: 'center', flexWrap: 'wrap', marginTop: 'var(--sp-xl)', opacity: Math.min(1, (progress - 0.35) * 5) }}>
              <img src="/junoh/images/20211029_191015.webp" alt="둘이 식당에서" className="section-img--pair" />
              <img src="/junoh/images/IMG_1886.webp" alt="당구장" className="section-img--pair" style={{ transform: `rotate(${Math.min(0, (0.45 - progress) * 20)}deg)` }} />
            </div>
          )}
          <TypeWriter text="같이 밥 먹고, 같이 당구 치고." progress={progress} startAt={0.5} endAt={0.65} />
          <TypeWriter text="...아, 이거 동거 아닌가?" progress={progress} startAt={0.7} endAt={0.82} />
          {progress > 0.85 && (
            <div className="warning-popup">
              ⚠️ 동거 시작
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
