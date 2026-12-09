import { integrantes } from '../data/grupo'
import Foto from './Foto'
import Reveal from './Reveal'

export default function Grupo() {
  return (
    <section id="grupo" className="secao">
      <h2>Apresentação do grupo</h2>
      <div className="grade-2">
        {integrantes.map((p) => (
          <Reveal key={p.id}>
            <article className="cartao pessoa">
              <Foto className="foto-grande" src={p.foto} alt={`Foto de ${p.nome}`} />
              <h3>{p.nome}</h3>
              <p>{p.apresentacao}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
