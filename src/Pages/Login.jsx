import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from "../supabase"
import CampoTexto from '../Components/CampoTexto'
import Botao from '../Components/Botao'
import './Login.css'

function Login() {
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const navegar = useNavigate()

    useEffect(() => {
        async function testarConexao() {
            const { data, error } = await supabase.auth.getSession()
            if (error) {
                console.log("Erro a consultar o Supabase", error.message)
            } else {
                console.log("Conexão com o Supabase bem sucedida")
            }
        }
            testarConexao()
        },[])

        async function entrar(evento) {
            evento.preventDefault()
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: senha
            })
        if (error) {
            alert("Email ou Senha incorretos!")
        }    
        navegar('/dashboard')
    }

    return (
        <div className="pagina-login">
            <form className="formulario-login" onSubmit={entrar}>
                <h1> Sistema de Gestão de Contribuintes </h1>

                <h2> Faça login para continuar </h2>

                <CampoTexto 
                    label="Email" 
                    tipo="email" 
                    valor={email}
                    onChange={(e) => setEmail(evento.target.value)}
                />
                <CampoTexto 
                    label="Senha" 
                    tipo="password" 
                    valor={senha}
                    onChange={(e) => setSenha(evento.target.value)}
                />
                <Botao type="submit"> Entrar</Botao>
            </form>
        </div>


    )
}

export default Login