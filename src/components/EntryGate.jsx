import { ParticleCanvas } from './ParticleCanvas'
import { useAudioContext } from '../contexts/AudioContext'

export function EntryGate({ onEnter }) {
  const { init } = useAudioContext()

  const handleEnter = () => {
    init()
    onEnter()
  }

  return (
    <div className="entry-gate">
      <ParticleCanvas mode="stars" count={100} />
      <div className="entry-gate__content">
        <p className="entry-gate__subtitle">
          준오에게 보내는 마지막 이야기
        </p>
        <h1 className="entry-gate__title">
          그 녀석이 결혼한다
        </h1>
        <button
          onClick={handleEnter}
          className="entry-gate__btn"
        >
          스토리 시작하기
        </button>
      </div>
    </div>
  )
}
