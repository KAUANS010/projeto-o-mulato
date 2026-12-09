import { sinopse } from '../data/site'
import Reveal from './Reveal'

export default function Sinopse() {
  return (
    <section id="sinopse" className="secao alt">
      <h2>Sinopse</h2>
      <Reveal className="texto-largo">
        <blockquote className="sinopse">{sinopse}</blockquote>
      </Reveal>
    </section>
  )
}
