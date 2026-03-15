import { ParticleCanvas } from './ParticleCanvas'
import { useAudioContext } from '../contexts/AudioContext'

export function EntryGate({ onEnter }) {
  const { init } = useAudioContext()

  const handleEnter = () => {
    init()
    onEnter()
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: '#1a1a2e',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 9000,
    }}>
      <ParticleCanvas mode="stars" count={100} />
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <p style={{ fontSize: 'var(--font-size-base)', color: '#888', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>
          준오에게 보내는 마지막 이야기
        </p>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 300, color: '#fff', marginBottom: '2rem', fontFamily: 'var(--font-monologue)' }}>
          그 녀석이 결혼한다
        </h1>
        <button
          onClick={handleEnter}
          style={{
            background: 'transparent', border: '1px solid rgba(255,255,255,0.3)', color: '#fff',
            padding: '14px 40px', fontSize: '1rem', cursor: 'pointer', borderRadius: '4px',
            transition: 'all 0.3s', letterSpacing: '0.1em',
          }}
          onMouseEnter={(e) => { e.target.style.background = 'rgba(255,255,255,0.1)'; e.target.style.borderColor = 'rgba(255,255,255,0.6)' }}
          onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.borderColor = 'rgba(255,255,255,0.3)' }}
        >
          스토리 시작하기
        </button>
      </div>
    </div>
  )
}
