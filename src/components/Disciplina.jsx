import { disciplina } from '../data/site'
import Reveal from './Reveal'

export default function Disciplina() {
  return (
    <section id="disciplina" className="secao alt">
      <h2>Apresentação da disciplina</h2>
      <Reveal className="texto-largo">
        <p className="destaque">{disciplina.nome} — Profa. {disciplina.professora}</p>
        {disciplina.paragrafos.map((t, i) => <p key={i}>{t}</p>)}
      </Reveal>
    </section>
  )
}
