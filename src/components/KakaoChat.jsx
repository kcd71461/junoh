export function KakaoChat({ messages, progress, startAt = 0, onClick }) {
  const visibleCount = Math.floor(
    messages.length * Math.max(0, Math.min(1, (progress - startAt) / 0.15))
  )

  return (
    <div onClick={onClick} style={{
      width: '280px',
      background: '#b2c7d9',
      borderRadius: '20px',
      padding: '20px 16px',
      margin: '0 auto',
      boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
      cursor: onClick ? 'pointer' : 'default',
    }}>
      <div style={{ textAlign: 'center', fontSize: '0.85rem', fontWeight: 600, color: '#333', marginBottom: '16px' }}>
        준오
      </div>
      {messages.slice(0, visibleCount).map((msg, i) => (
        <div key={i} style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '8px', animation: 'fadeInUp 0.3s ease' }}>
          <div style={{
            background: '#fff',
            padding: '8px 14px',
            borderRadius: '16px',
            borderTopLeftRadius: '4px',
            fontSize: '0.9rem',
            color: '#333',
            maxWidth: '80%',
          }}>
            {msg}
          </div>
        </div>
      ))}
    </div>
  )
}
