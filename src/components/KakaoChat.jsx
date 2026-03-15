export function KakaoChat({ messages, progress, startAt = 0, onClick }) {
  const visibleCount = Math.floor(
    messages.length * Math.max(0, Math.min(1, (progress - startAt) / 0.15))
  )

  return (
    <div className="kakao-chat" onClick={onClick}>
      <div className="kakao-chat__header">
        준오
      </div>
      {messages.slice(0, visibleCount).map((msg, i) => (
        <div key={i} className="kakao-chat__bubble">
          <div className="kakao-chat__text">
            {msg}
          </div>
        </div>
      ))}
    </div>
  )
}
