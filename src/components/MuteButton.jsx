import { useAudioContext } from '../contexts/AudioContext'

export function MuteButton() {
  const { muted, toggleMute } = useAudioContext()

  return (
    <button
      onClick={toggleMute}
      aria-label={muted ? '소리 켜기' : '소리 끄기'}
      className="mute-btn"
    >
      {muted ? '🔇' : '🔊'}
    </button>
  )
}
