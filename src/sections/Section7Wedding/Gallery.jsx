import { useState } from 'react'

const photos = [
  '/junoh/images/IMG_2152.webp',
  '/junoh/images/IMG_3610.webp',
  '/junoh/images/20221217_152102.webp',
  '/junoh/images/20241019_163828.webp',
  '/junoh/images/IMG_5010.webp',
  '/junoh/images/IMG_1827.webp',
]

export function Gallery() {
  const [selected, setSelected] = useState(null)
  return (
    <div style={{ margin: '2rem 0' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px', padding: '0 1rem' }}>
        {photos.map((src, i) => (
          <img key={i} src={src} alt={`갤러리 ${i+1}`} onClick={() => setSelected(i)}
            style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', cursor: 'pointer', borderRadius: '2px' }} loading="lazy" />
        ))}
      </div>
      {selected !== null && (
        <div onClick={() => setSelected(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <img src={photos[selected]} alt="확대" style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain' }} />
          <button onClick={(e) => { e.stopPropagation(); setSelected((selected - 1 + photos.length) % photos.length) }} style={{ position: 'absolute', left: '1rem', fontSize: '2rem', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>‹</button>
          <button onClick={(e) => { e.stopPropagation(); setSelected((selected + 1) % photos.length) }} style={{ position: 'absolute', right: '1rem', fontSize: '2rem', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>›</button>
        </div>
      )}
    </div>
  )
}
