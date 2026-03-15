import { useRef, useState } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { TypeWriter } from '../components/TypeWriter'
import { Polaroid } from '../components/Polaroid'
import { FilmGrain } from '../components/FilmGrain'
import { Toast } from '../components/Toast'

export default function Section2HighSchool() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef)
  const [showToast, setShowToast] = useState(false)

  return (
    <section ref={sectionRef} className="section" style={{ height: '400vh', background: 'linear-gradient(to bottom, var(--sepia-1), var(--sepia-2))' }}>
      <div className="film-grain" />
      {progress < 0.08 && <div className="vhs-overlay" />}
      <div className="section__sticky" style={{ filter: 'sepia(0.3)' }}>
        {progress < 0.5 && (
          <div className="section__content monologue--dark">
            <TypeWriter text="2012년. 옥야고등학교 1학년 4반." progress={progress} startAt={0.02} endAt={0.15} />
            <TypeWriter text="그 녀석은 언제나 웃고 있었다." progress={progress} startAt={0.18} endAt={0.3} />
            {progress > 0.2 && (
              <div style={{ marginTop: 'var(--sp-xl)', opacity: Math.min(1, (progress - 0.2) * 5), position: 'relative', display: 'inline-block' }}>
                <img src="/junoh/images/DSC_0039.webp" alt="고교 졸업식" className="section-img" />
                {progress > 0.35 && (
                  <span className="handwriting annotation" style={{ bottom: '25%', left: '15%' }}>
                    ↑ 이 녀석
                  </span>
                )}
              </div>
            )}
          </div>
        )}
        {progress >= 0.5 && (
          <div className="section__content monologue--dark">
            <TypeWriter text="야자실에서 옆자리에 앉았다." progress={progress} startAt={0.5} endAt={0.6} />
            <TypeWriter text="...매일 잤다." progress={progress} startAt={0.63} endAt={0.72} />
            {progress > 0.65 && (
              <div style={{ marginTop: 'var(--sp-xl)', opacity: Math.min(1, (progress - 0.65) * 5) }}>
                <Polaroid src="/junoh/images/IMG_0319.webp" alt="야자실에서 잠든 모습" caption="쿨쿨..." rotation={-3} onClick={() => setShowToast(true)} />
              </div>
            )}
          </div>
        )}
      </div>
      <Toast message="야! 일어나!" visible={showToast} onClose={() => setShowToast(false)} />
    </section>
  )
}
