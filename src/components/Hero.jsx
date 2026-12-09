import { site } from '../data/site'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-conteudo">
        <h1>{site.titulo}</h1>
        <p className="subtitulo">{site.subtitulo}</p>
        <p className="chamada">{site.chamada}</p>
        <p className="selo">{site.trabalho}</p>
        <a className="botao" href="#grupo">Conheça o trabalho</a>
      </div>
    </section>
  )
}
