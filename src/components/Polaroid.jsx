export function Polaroid({ src, alt, caption, rotation = 0, onClick }) {
  return (
    <div
      className="polaroid"
      onClick={onClick}
      style={{
        transform: `rotate(${rotation}deg)`,
        background: '#fff',
        padding: '12px 12px 40px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        cursor: onClick ? 'pointer' : 'default',
        display: 'inline-block',
      }}
    >
      <img src={src} alt={alt} style={{ width: '100%', maxWidth: '300px', display: 'block' }} loading="lazy" />
      {caption && (
        <p className="handwriting" style={{ textAlign: 'center', marginTop: '8px', color: '#333', fontSize: '0.9rem' }}>
          {caption}
        </p>
      )}
    </div>
  )
}
