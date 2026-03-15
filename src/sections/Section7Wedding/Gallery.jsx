import { useState, useEffect, useCallback } from 'react'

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

  const handlePrev = useCallback(() => {
    setSelected(prev => (prev - 1 + photos.length) % photos.length)
  }, [])

  const handleNext = useCallback(() => {
    setSelected(prev => (prev + 1) % photos.length)
  }, [])

  const handleClose = useCallback(() => {
    setSelected(null)
  }, [])

  useEffect(() => {
    if (selected === null) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose()
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'ArrowRight') handleNext()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selected, handleClose, handlePrev, handleNext])

  return (
    <div style={{ margin: 'var(--sp-xl) 0' }}>
      <div className="gallery__grid">
        {photos.map((src, i) => (
          <img key={i} src={src} alt={`갤러리 ${i+1}`} onClick={() => setSelected(i)}
            className="gallery__thumb" loading="lazy" />
        ))}
      </div>
      {selected !== null && (
        <div className="lightbox" onClick={handleClose}>
          <img src={photos[selected]} alt="확대" className="lightbox__img" />
          <button className="lightbox__close" onClick={(e) => { e.stopPropagation(); handleClose() }} aria-label="닫기">&times;</button>
          <button className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); handlePrev() }} aria-label="이전">&#8249;</button>
          <button className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); handleNext() }} aria-label="다음">&#8250;</button>
        </div>
      )}
    </div>
  )
}
