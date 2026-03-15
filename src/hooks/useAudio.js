import { useRef, useState, useCallback, useEffect } from 'react'
import { Howl, Howler } from 'howler'

const bgmTracks = {
  piano: '/junoh/audio/bgm-piano.mp3',
  city: '/junoh/audio/bgm-city.mp3',
  upbeat: '/junoh/audio/bgm-upbeat.mp3',
  wedding: '/junoh/audio/bgm-wedding.mp3',
  ending: '/junoh/audio/bgm-ending.mp3',
}

export function useAudio() {
  const [muted, setMuted] = useState(false)
  const [initialized, setInitialized] = useState(false)
  const currentBgm = useRef(null)
  const currentBgmKey = useRef(null)
  const sfxHowl = useRef(null)

  const init = useCallback(() => {
    if (initialized) return
    setInitialized(true)
  }, [initialized])

  const playBgm = useCallback((trackKey) => {
    if (!initialized) return
    if (currentBgmKey.current === trackKey) return
    currentBgmKey.current = trackKey

    if (currentBgm.current) {
      currentBgm.current.fade(currentBgm.current.volume(), 0, 1000)
      const old = currentBgm.current
      setTimeout(() => old.unload(), 1500)
    }

    const track = new Howl({
      src: [bgmTracks[trackKey]],
      loop: true,
      volume: 0,
    })
    track.play()
    track.fade(0, 0.4, 1000)
    currentBgm.current = track
  }, [initialized])

  const stopBgm = useCallback(() => {
    if (currentBgm.current) {
      currentBgm.current.fade(currentBgm.current.volume(), 0, 500)
      const old = currentBgm.current
      setTimeout(() => { old.stop(); old.unload() }, 600)
      currentBgm.current = null
      currentBgmKey.current = null
    }
  }, [])

  const playSfx = useCallback((src) => {
    if (!initialized) return
    const sfx = new Howl({ src: [src], volume: 0.5 })
    sfx.play()
  }, [initialized])

  const toggleMute = useCallback(() => {
    setMuted(prev => {
      Howler.mute(!prev)
      return !prev
    })
  }, [])

  useEffect(() => {
    return () => {
      currentBgm.current?.unload()
      sfxHowl.current?.unload()
    }
  }, [])

  return { init, playBgm, stopBgm, playSfx, toggleMute, muted, initialized }
}
