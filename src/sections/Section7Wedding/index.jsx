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
    <section ref={sectionRef} className="section" style={{ minHeight: '100vh', background: 'linear-gradient(to bottom, var(--gold-1), var(--cream))', paddingBottom: 'var(--sp-2xl)' }}>
      <ParticleCanvas mode="petals" count={80} direction="down" />
      <div className="wedding-info">
        <div className="section__content" style={{ marginBottom: 'var(--sp-2xl)' }}>
          {lines.map((line, i) => <TypeWriter key={i} text={line.text} progress={progress} startAt={line.start} endAt={line.end} />)}
        </div>
        <h2 className="wedding-info__couple">
          박준오 ♥ 김희래
        </h2>
        <div style={{ textAlign: 'center', margin: 'var(--sp-xl) 0' }}>
          <img src="/junoh/images/IMG_3610.webp" alt="단체사진" className="wedding-info__photo" />
        </div>
        <CountdownTimer />
        <hr className="wedding-info__divider" />
        <Greeting />
        <hr className="wedding-info__divider" />
        <Gallery />
        <hr className="wedding-info__divider" />
        <AccountInfo />
        <hr className="wedding-info__divider" />
        <LocationMap />
        <hr className="wedding-info__divider" />
        <Guestbook />
      </div>
    </section>
  )
}
