import { useEffect, useRef, useState } from 'react'

// Faz o conteúdo aparecer suavemente (fade-in) quando entra na tela
export default function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  const [visivel, setVisivel] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisivel(true); obs.disconnect() }
    }, { threshold: 0.12 })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${visivel ? 'on' : ''} ${className}`}>{children}</div>
}
