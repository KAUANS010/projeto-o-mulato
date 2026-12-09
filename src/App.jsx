import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Grupo from './components/Grupo'
import Disciplina from './components/Disciplina'
import Autor from './components/Autor'
import Sinopse from './components/Sinopse'
import Textos from './components/Textos'
import Footer from './components/Footer'

// Página única: cada seção é um componente com um id usado pelo menu
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Grupo />
        <Disciplina />
        <Autor />
        <Sinopse />
        <Textos />
      </main>
      <Footer />
    </>
  )
}
