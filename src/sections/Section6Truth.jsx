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

  return (
    <section ref={sectionRef} className="section" style={{
      height: '400vh',
      background: progress < 0.5 ? '#16213e' : `rgb(${Math.round(22 + (243-22)*(progress-0.5)*2)}, ${Math.round(33 + (156-33)*(progress-0.5)*2)}, ${Math.round(62 + (18-62)*(progress-0.5)*2)})`,
      transition: 'background 1.2s ease',
    }}>
      <ParticleCanvas mode={particleMode} count={150} />
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 2rem',
      }}>
        {progress < 0.3 && (
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url(/junoh/images/IMG_1827.webp)', backgroundSize: 'cover', backgroundPosition: 'center',
            filter: `blur(${Math.max(0, (0.15 - progress) * 50)}px)`, opacity: Math.min(0.6, progress * 3),
          }} />
        )}
        {/* Floating polaroids */}
        {progress > 0.35 && progress < 0.7 && (
          <>
            <div style={{ position: 'absolute', left: '5%', top: `${30 + progress * 20}%`, opacity: 0.4, transform: 'rotate(-8deg) scale(0.35)' }}>
              <Polaroid src="/junoh/images/IMG_0319.webp" alt="야자실" />
            </div>
            <div style={{ position: 'absolute', right: '5%', top: `${40 + progress * 15}%`, opacity: 0.3, transform: 'rotate(5deg) scale(0.3)' }}>
              <Polaroid src="/junoh/images/20211029_191015.webp" alt="식당" />
            </div>
          </>
        )}
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <TypeWriter text="사실 알고 있었다." progress={progress} startAt={0.05} endAt={0.15} />
          <TypeWriter text="준오가 웃는 이유가 나 때문이 아니라는 걸." progress={progress} startAt={0.18} endAt={0.3} />
          <TypeWriter text="야자실에서 잠든 네 옆에서," progress={progress} startAt={0.35} endAt={0.43} />
          <TypeWriter text="미국에서 돌아온 네가 다시 내 옆에 앉았을 때," progress={progress} startAt={0.45} endAt={0.55} />
          <TypeWriter text="새벽에 네 잠버릇을 피하며 누워있을 때도," progress={progress} startAt={0.57} endAt={0.67} />
          <TypeWriter text="나는 그냥... 네 옆에 있는 게 좋았다." progress={progress} startAt={0.72} endAt={0.82} />
          {progress > 0.75 && (
            <div style={{ marginTop: '2rem', opacity: Math.min(1, (progress - 0.75) * 5) }}>
              <img src="/junoh/images/IMG_5010.webp" alt="정자에서 혼자" style={{ maxWidth: '80%', maxHeight: '40vh', borderRadius: '8px' }} />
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
