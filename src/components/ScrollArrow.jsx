export function ScrollArrow() {
  return (
    <div style={{
      position: 'absolute',
      bottom: '2rem',
      left: '50%',
      transform: 'translateX(-50%)',
      animation: 'bounce 2s infinite',
      opacity: 0.6,
      fontSize: '1.5rem',
      color: '#fff',
    }}>
      ↓
    </div>
  )
}
