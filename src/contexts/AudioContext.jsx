import { createContext, useContext } from 'react'
import { useAudio } from '../hooks/useAudio'

const AudioCtx = createContext(null)

export function AudioProvider({ children }) {
  const audio = useAudio()
  return <AudioCtx.Provider value={audio}>{children}</AudioCtx.Provider>
}

export function useAudioContext() {
  const ctx = useContext(AudioCtx)
  if (!ctx) throw new Error('useAudioContext must be used within AudioProvider')
  return ctx
}
