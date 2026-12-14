import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Login from '../Pages/Login'
import Cabecalho from '../Components/Cabecalho'
import MenuLateral from '../Components/MenuLateral'
import CampoTexto from '../Components/CampoTexto'
import Botao from '../Components/Botao'
import './Dashboard.css'
import CartaoIndicador from '../Components/CartaoIndicador'

function Dashboard() {
  const [email, setEmail] = useState('')
  const navegar = useNavigate()

  const handleEmailChange = (event) => {
    setEmail(event.target.value)
  }

  return (
    <>
      <Cabecalho />
      <div className="layout">
        <MenuLateral />
        <main className="conteudo">
          <h2>Dashboard</h2>
          <CampoTexto
            label="Cadastre seu email para acompanhar as novidades"
            tipo="email"
            value={email}
            onChange={handleEmailChange}
          />
          <Botao>Cadastrar</Botao>
          <br>
          </br>
          
        </main>
      </div>
                <footer> Desenvolvido por Maria Sophia </footer>
    </>
  )
}

export default Dashboard