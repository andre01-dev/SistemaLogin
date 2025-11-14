import { useState } from "react"
import api from "../../api.js"
import { Link, useNavigate } from 'react-router';
import './registre.scss'


export default function RegistrarUsuario() {
    const [nome_usuario, setNome_usuario] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const navigate = useNavigate();

    async function PgAdm() {
        navigate("/registrar/adm")
    }

    async function RegistrarUsuario() {
        try {
            const response = await api.post("/registrar/usuario", {
                nome_usuario,
                email,
                senha
            })
            alert("Usuario registrado")
            setEmail("")
            setNome_usuario("")
            setSenha("")
        }
        catch (err) {
            console.log(err);
            if (err.response) {
                alert(err.response.data.error);
            } else {
                alert("Erro ao registrar usuário");
            }
        }
    }

    return (
        <div className="container-registrar">
            <div className="card-registrar">
                <Link to={"/entrar/usuario"}>Entrar </Link>

                <h1>Registre - se</h1>
                <div className="inputs">
                    <input type="text" placeholder="Digite seu Nome" value={nome_usuario} onChange={(e) => setNome_usuario(e.target.value)} />
                    <input type="text" placeholder="Informe seu Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <input type="password" placeholder="Cria sua senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
                </div>
                <button onClick={RegistrarUsuario}>Registrar-se</button>
                <button onClick={PgAdm}>Sou ADM</button>

            </div>
        </div>
    )
}