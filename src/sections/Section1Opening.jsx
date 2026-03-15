import { useRef } from 'react'
import { ParticleCanvas } from '../components/ParticleCanvas'
import { TypeWriter } from '../components/TypeWriter'
import { ScrollArrow } from '../components/ScrollArrow'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { useAudioContext } from '../contexts/AudioContext'
import { useEffect } from 'react'

const lines = [
  { text: '2026년 5월 23일.', start: 0.05, end: 0.2 },
  { text: '준오가 결혼한다.', start: 0.25, end: 0.45 },
  { text: '...나를 두고.', start: 0.55, end: 0.75 },
]

export default function Section1Opening() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef)
  const { playBgm } = useAudioContext()
  const shakeActive = progress > 0.8 && progress < 0.9

  useEffect(() => {
    if (progress > 0.01 && progress < 0.05) playBgm('piano')
  }, [progress > 0.01])

  return (
    <section ref={sectionRef} className="section" style={{ height: '300vh', background: 'linear-gradient(to bottom, #1a1a2e, #16213e)' }}>
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        animation: shakeActive ? 'shake 0.1s infinite' : 'none',
      }}>
        <ParticleCanvas mode="stars" direction="down" count={200} />
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '0 2rem' }}>
          {lines.map((line, i) => (
            <TypeWriter key={i} text={line.text} progress={progress} startAt={line.start} endAt={line.end} />
          ))}
        </div>
        {progress < 0.1 && <ScrollArrow />}
      </div>
    </section>
  )
}
