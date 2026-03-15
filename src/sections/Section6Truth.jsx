import { useRef, useEffect } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { TypeWriter } from '../components/TypeWriter'
import { ParticleCanvas } from '../components/ParticleCanvas'
import { Polaroid } from '../components/Polaroid'
import { useAudioContext } from '../contexts/AudioContext'

export default function Section6Truth() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef)
  const { playBgm } = useAudioContext()
  const particleMode = progress < 0.6 ? 'stars' : 'fireflies'

  useEffect(() => {
    if (progress > 0.01 && progress < 0.05) playBgm('piano')
  }, [progress > 0.01])

  // Color interpolation from blue-1 (#0f1628) to gold tones using token base values
  const bgColor = progress < 0.5
    ? 'var(--blue-1)'
    : `rgb(${Math.round(15 + (243-15)*(progress-0.5)*2)}, ${Math.round(22 + (156-22)*(progress-0.5)*2)}, ${Math.round(40 + (18-40)*(progress-0.5)*2)})`

  return (
    <section ref={sectionRef} className="section" style={{
      height: '400vh',
      background: bgColor,
      transition: 'background 1.2s ease',
    }}>
      <ParticleCanvas mode={particleMode} count={150} />
      <div className="section__sticky">
        {progress < 0.3 && (
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url(/junoh/images/IMG_1827.webp)', backgroundSize: 'cover', backgroundPosition: 'center',
            filter: `blur(${Math.max(0, (0.15 - progress) * 50)}px)`, opacity: Math.min(0.6, progress * 3),
          }} />
        )}
        {/* Floating polaroids — larger and better positioned */}
        {progress > 0.35 && progress < 0.7 && (
          <>
            <div style={{ position: 'absolute', left: '2%', bottom: '15%', opacity: 0.25, transform: 'rotate(-6deg) scale(0.5)', transition: 'opacity 1s' }}>
              <Polaroid src="/junoh/images/IMG_0319.webp" alt="야자실" />
            </div>
            <div style={{ position: 'absolute', right: '2%', bottom: '20%', opacity: 0.2, transform: 'rotate(4deg) scale(0.45)', transition: 'opacity 1s' }}>
              <Polaroid src="/junoh/images/20211029_191015.webp" alt="식당" />
            </div>
          </>
        )}
        <div className="section__content">
          <TypeWriter text="사실 알고 있었다." progress={progress} startAt={0.05} endAt={0.15} />
          <TypeWriter text="준오가 웃는 이유가 나 때문이 아니라는 걸." progress={progress} startAt={0.18} endAt={0.3} />
          <TypeWriter text="야자실에서 잠든 네 옆에서," progress={progress} startAt={0.35} endAt={0.43} />
          <TypeWriter text="미국에서 돌아온 네가 다시 내 옆에 앉았을 때," progress={progress} startAt={0.45} endAt={0.55} />
          <TypeWriter text="새벽에 네 잠버릇을 피하며 누워있을 때도," progress={progress} startAt={0.57} endAt={0.67} />
          <TypeWriter text="나는 그냥... 네 옆에 있는 게 좋았다." progress={progress} startAt={0.72} endAt={0.82} />
          {progress > 0.75 && (
            <div style={{ marginTop: 'var(--sp-xl)', opacity: Math.min(1, (progress - 0.75) * 5) }}>
              <img src="/junoh/images/IMG_5010.webp" alt="정자에서 혼자" className="section-img" style={{ maxWidth: '80%', maxHeight: '40vh', margin: '0 auto' }} />
            </div>
          )}
          <TypeWriter text="근데 이제 네 옆자리는 다른 사람 거다." progress={progress} startAt={0.85} endAt={0.92} />
          <div style={{ animation: progress > 0.93 ? 'shake 0.3s ease 1' : 'none' }}>
            <TypeWriter text="...축하한다, 이 나쁜 놈아." progress={progress} startAt={0.93} endAt={0.99} />
          </div>
        </div>
      </div>
    </section>
  )
}
