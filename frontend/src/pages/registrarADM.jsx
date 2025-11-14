import { useState } from "react"
import api from "../../api.js"
import {Link, useNavigate} from 'react-router';
import './registre.scss'


export default function RegistrarAdm() {
    const [nome_usuario, setNome_usuario] = useState("");
    const [senha, setSenha] = useState("");
    const navigate = useNavigate();

    async function RegistrarAdm() {
        try{
            const response = await api.post("/registrar/adm", {
                nome_usuario,
                senha
            })
            alert("Adm registrado")
            setNome_usuario("")
            setSenha("")
            navigate("/entrar/adm")
        }
        catch{
            alert("Erro ao registrar ADM");
        }
    }

    async function RegUsuario() {
        navigate("/registrar/usuario")
    }

    return(
        <div className="container-registrar">
            <div className="card-registrar">
            <Link to={"/entrar/adm"}>Entrar </Link>
            
            <h1>Registre-se ADM</h1>
            <div className="inputs">
            <input type="text" placeholder="Usuário" value={nome_usuario} onChange={(e) => setNome_usuario(e.target.value)} />
            <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
            </div>
            <button onClick={RegistrarAdm}>Registrar-se</button>
            <button onClick={RegUsuario}>Sou Usuário</button>
            </div>
        </div>
    )
}