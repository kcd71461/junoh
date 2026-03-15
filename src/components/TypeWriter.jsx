export function TypeWriter({ text, progress, startAt = 0, endAt = 1, className = '' }) {
  const localProgress = Math.max(0, Math.min(1, (progress - startAt) / (endAt - startAt)))
  const visibleChars = Math.floor(text.length * localProgress)

  if (visibleChars === 0) return null

  return (
    <p className={`monologue ${className}`} aria-label={text}>
      {text.slice(0, visibleChars)}
      {visibleChars < text.length && <span className="cursor">|</span>}
    </p>
  )
}
