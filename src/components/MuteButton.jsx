import { useAudioContext } from '../contexts/AudioContext'

export function MuteButton() {
  const { muted, toggleMute } = useAudioContext()

  return (
    <button
      onClick={toggleMute}
      aria-label={muted ? '소리 켜기' : '소리 끄기'}
      style={{
        position: 'fixed',
        top: '1rem',
        right: '1rem',
        zIndex: 9999,
        background: 'rgba(0,0,0,0.5)',
        border: 'none',
        borderRadius: '50%',
        width: '44px',
        height: '44px',
        fontSize: '1.25rem',
        cursor: 'pointer',
        color: '#fff',
        backdropFilter: 'blur(4px)',
      }}
    >
      {muted ? '🔇' : '🔊'}
    </button>
  )
}
