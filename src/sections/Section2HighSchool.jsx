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
    <section ref={sectionRef} className="section" style={{ height: '400vh', background: 'linear-gradient(to bottom, #ffecd2, #fcb69f)' }}>
      <FilmGrain />
      {progress < 0.08 && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 30, pointerEvents: 'none',
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)',
          animation: 'vhsFlicker 0.1s infinite',
        }} />
      )}
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        filter: 'sepia(0.3)', padding: '0 2rem',
      }}>
        {progress < 0.5 && (
          <div style={{ textAlign: 'center', color: '#333' }}>
            <TypeWriter text="2012년. 옥야고등학교 1학년 4반." progress={progress} startAt={0.02} endAt={0.15} />
            <TypeWriter text="그 녀석은 언제나 웃고 있었다." progress={progress} startAt={0.18} endAt={0.3} />
            {progress > 0.2 && (
              <div style={{ marginTop: '2rem', opacity: Math.min(1, (progress - 0.2) * 5), position: 'relative', display: 'inline-block' }}>
                <img src="/junoh/images/DSC_0039.webp" alt="고교 졸업식" style={{ maxWidth: '90%', maxHeight: '50vh', borderRadius: '4px' }} />
                {progress > 0.35 && (
                  <span className="handwriting" style={{ position: 'absolute', top: '20%', right: '-60px', color: '#e94560', fontSize: '1.2rem', animation: 'fadeIn 0.5s ease' }}>
                    ← 이 녀석
                  </span>
                )}
              </div>
            )}
          </div>
        )}
        {progress >= 0.5 && (
          <div style={{ textAlign: 'center', color: '#333' }}>
            <TypeWriter text="야자실에서 옆자리에 앉았다." progress={progress} startAt={0.5} endAt={0.6} />
            <TypeWriter text="...매일 잤다." progress={progress} startAt={0.63} endAt={0.72} />
            {progress > 0.65 && (
              <div style={{ marginTop: '2rem', opacity: Math.min(1, (progress - 0.65) * 5) }}>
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
