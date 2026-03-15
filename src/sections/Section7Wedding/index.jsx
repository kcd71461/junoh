import { useRef, useEffect } from 'react'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { TypeWriter } from '../../components/TypeWriter'
import { ParticleCanvas } from '../../components/ParticleCanvas'
import { CountdownTimer } from './CountdownTimer'
import { Greeting } from './Greeting'
import { AccountInfo } from './AccountInfo'
import { LocationMap } from './LocationMap'
import { Gallery } from './Gallery'
import { Guestbook } from './Guestbook'
import { useAudioContext } from '../../contexts/AudioContext'

const lines = [
  { text: '준오야.', start: 0.02, end: 0.05 },
  { text: '4년 동안 네 잠버릇이랑 싸우느라 고생 많았다.', start: 0.06, end: 0.12 },
  { text: '...이제 그건 희래 몫이다.', start: 0.13, end: 0.18 },
  { text: '솔직히 아직도 네가 좋다.', start: 0.2, end: 0.25 },
  { text: '근데 네가 웃는 얼굴이 더 좋으니까.', start: 0.26, end: 0.32 },
  { text: '희래가 널 웃게 해준다면, 뭐... 보내줄 수 있다.', start: 0.33, end: 0.4 },
  { text: '행복해라, 박준오.', start: 0.42, end: 0.47 },
  { text: '아니, 행복해라, 박준오 ♥ 김희래.', start: 0.48, end: 0.55 },
]

export default function Section7Wedding() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef)
  const { playBgm } = useAudioContext()

  useEffect(() => {
    if (progress > 0.01 && progress < 0.05) playBgm('wedding')
  }, [progress > 0.01])

  return (
    <section ref={sectionRef} className="section" style={{ minHeight: '100vh', background: 'linear-gradient(to bottom, #f39c12, #ffecd2)', paddingBottom: '4rem' }}>
      <ParticleCanvas mode="petals" count={80} direction="down" />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '480px', margin: '0 auto', padding: '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem', color: '#333' }}>
          {lines.map((line, i) => <TypeWriter key={i} text={line.text} progress={progress} startAt={line.start} endAt={line.end} />)}
        </div>
        <h2 style={{ textAlign: 'center', fontSize: 'var(--font-size-2xl)', fontWeight: 300, color: '#333', margin: '2rem 0' }}>
          박준오 ♥ 김희래
        </h2>
        <div style={{ textAlign: 'center', margin: '2rem 0' }}>
          <img src="/junoh/images/IMG_3610.webp" alt="단체사진" style={{ maxWidth: '100%', borderRadius: '8px', border: '8px solid #fff', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
        </div>
        <CountdownTimer />
        <hr style={{ border: 'none', borderTop: '1px solid #e0d5c5', margin: '2rem 0' }} />
        <Greeting />
        <hr style={{ border: 'none', borderTop: '1px solid #e0d5c5', margin: '2rem 0' }} />
        <Gallery />
        <hr style={{ border: 'none', borderTop: '1px solid #e0d5c5', margin: '2rem 0' }} />
        <AccountInfo />
        <hr style={{ border: 'none', borderTop: '1px solid #e0d5c5', margin: '2rem 0' }} />
        <LocationMap />
        <hr style={{ border: 'none', borderTop: '1px solid #e0d5c5', margin: '2rem 0' }} />
        <Guestbook />
      </div>
    </section>
  )
}
