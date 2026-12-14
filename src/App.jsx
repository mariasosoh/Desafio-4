import { useState } from 'react'
import Cabecalho from './components/Cabecalho'
import MenuLateral from './components/MenuLateral'
import Login from './Pages/Login'
import Dashboard from './pages/Dashboard'
import AreasContribuicao from './pages/AreasdeContribuicao'
import Contribuintes from './pages/Contribuintes'

function App() {
  const [pagina, setPagina] = useState('Login')

  if (pagina === 'Login') {
    return <Login entrar={() => setPagina('Dashboard')} />
  }

  return (
    <div>
      <Cabecalho />

      <div className="layout">
        <MenuLateral mudarPagina={setPagina} />

        <main>
          {pagina === 'Dashboard' && <Dashboard />}
          {pagina === 'Áreas de contribuição' && <AreasContribuicao />}
          {pagina === 'Contribuintes' && <Contribuintes />}
        </main>
      </div>
    </div>
  )
}

export default App