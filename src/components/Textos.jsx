import { useState } from 'react'
import { carta, diario, depoimentos } from '../data/textos'
import { integrantes } from '../data/grupo'
import Foto from './Foto'

// Quebra o texto em parágrafos (separados por linha em branco)
const paragrafos = (t) => t.split('\n\n').map((p, i) => <p key={i}>{p}</p>)

const abas = [['carta', 'Carta de amor'], ['diario', 'Página de diário'], ['depoimentos', 'Depoimentos']]

export default function Textos() {
  const [aba, setAba] = useState('carta')
  return (
    <section id="textos" className="secao">
      <h2>Nossos textos</h2>
      <div className="abas" role="tablist" aria-label="Escolha o texto">
        {abas.map(([id, nome]) => (
          <button key={id} role="tab" id={`aba-${id}`} aria-selected={aba === id}
            aria-controls="painel" className={aba === id ? 'ativa' : ''} onClick={() => setAba(id)}>
            {nome}
          </button>
        ))}
      </div>

      {/* key força a animação de entrada a cada troca de aba */}
      <div id="painel" role="tabpanel" aria-labelledby={`aba-${aba}`} key={aba} className="painel">
        {aba === 'carta' && (
          <article className="papel manuscrito carta">
            <p className="data">{carta.data}</p>
            <p>{carta.saudacao}</p>
            {paragrafos(carta.corpo)}
            <p className="assina">{carta.despedida}<br /><strong>{carta.assinatura}</strong></p>
          </article>
        )}
        {aba === 'diario' && (
          <article className="papel manuscrito diario">
            <p className="data">{diario.data}</p>
            <p>{diario.titulo}</p>
            {paragrafos(diario.corpo)}
            <p className="assina">{diario.assinatura}</p>
          </article>
        )}
        {aba === 'depoimentos' && (
          <div className="grade-2">
            {depoimentos.map((d) => {
              const p = integrantes.find((i) => i.id === d.integrante)
              return (
                <article key={d.integrante} className="papel depoimento">
                  <header>
                    <Foto className="foto-pequena" src={p.foto} alt={`Foto de ${p.nome}`} />
                    <h3>{p.nome}</h3>
                  </header>
                  <div className="manuscrito">{paragrafos(d.texto)}</div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
