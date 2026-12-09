// Foto com imagem substituta caso o arquivo não exista
export default function Foto({ src, alt, className = '' }) {
  const base = import.meta.env.BASE_URL
  return (
    <img
      className={className}
      src={base + src}
      alt={alt}
      loading="lazy"
      onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = base + 'img/placeholder.svg' }}
    />
  )
}
