import { useState } from 'react'

// Itens do menu: o id deve ser igual ao id da seção
const itens = [
  ['inicio', 'Início'], ['grupo', 'Grupo'], ['disciplina', 'Disciplina'],
  ['autor', 'Autor'], ['sinopse', 'Sinopse'], ['textos', 'Nossos textos'],
]

export default function Navbar() {
  const [aberto, setAberto] = useState(false)
  return (
    <header className="navbar">
      <nav aria-label="Menu principal">
        <a href="#inicio" className="marca">O Mulato</a>
        <button className="hamburguer" aria-expanded={aberto} aria-controls="menu"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} onClick={() => setAberto(!aberto)}>
          <span /><span /><span />
        </button>
        <ul id="menu" className={aberto ? 'aberto' : ''}>
          {itens.map(([id, nome]) => (
            <li key={id}><a href={`#${id}`} onClick={() => setAberto(false)}>{nome}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
