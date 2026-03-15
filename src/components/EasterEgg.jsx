import { useRef, useCallback } from 'react'

export function EasterEgg({ threshold = 5, onTrigger, children }) {
  const countRef = useRef(0)
  const timerRef = useRef(null)

  const handleClick = useCallback(() => {
    countRef.current++
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => { countRef.current = 0 }, 1000)
    if (countRef.current >= threshold) {
      onTrigger()
      countRef.current = 0
    }
  }, [threshold, onTrigger])

  return <div onClick={handleClick}>{children}</div>
}
