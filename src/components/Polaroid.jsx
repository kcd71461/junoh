export function Polaroid({ src, alt, caption, rotation = 0, onClick }) {
  return (
    <div
      className={onClick ? 'polaroid polaroid--interactive' : 'polaroid'}
      onClick={onClick}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <img className="polaroid__img" src={src} alt={alt} loading="lazy" />
      {caption && (
        <p className="polaroid__caption handwriting">
          {caption}
        </p>
      )}
    </div>
  )
}
