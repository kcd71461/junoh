import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollProgress(sectionRef, options = {}) {
  const [progress, setProgress] = useState(0)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current) return
    triggerRef.current = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: options.start || 'top top',
      end: options.end || 'bottom bottom',
      scrub: true,
      pin: options.pin || false,
      onUpdate: (self) => setProgress(self.progress),
    })
    return () => triggerRef.current?.kill()
  }, [sectionRef, options.start, options.end, options.pin])

  return progress
}
