import { autor } from '../data/autor'
import Foto from './Foto'
import Reveal from './Reveal'

export default function Autor() {
  return (
    <section id="autor" className="secao">
      <h2>Sobre o autor: {autor.nome}</h2>
      <Foto className="foto-grande foto-autor" src="img/aluisio.jpg" alt={`Retrato de ${autor.nome}`} />
      <Reveal className="texto-largo">
        {autor.resumo.map((t, i) => <p key={i}>{t}</p>)}
      </Reveal>
      <h3 className="subtitulo-secao">Outras obras</h3>
      <ul className="obras">
        {autor.obras.map((o) => (
          <li key={o.titulo} className="cartao obra">
            <strong>{o.titulo}</strong>
            <span>{o.ano}</span>
          </li>
        ))}
      </ul>
      <p className="nota">Entre outras.</p>
    </section>
  )
}
