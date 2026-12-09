import { site, disciplina } from '../data/site'
import { integrantes } from '../data/grupo'

export default function Footer() {
  return (
    <footer className="rodape">
      <p>{integrantes.map((i) => i.nome).join(' e ')}</p>
      <p>Disciplina de {disciplina.nome} — Profa. {disciplina.professora}</p>
      <p>{site.instituicao}, {site.ano}</p>
      <p className="ref">{site.referencia}</p>
    </footer>
  )
}
