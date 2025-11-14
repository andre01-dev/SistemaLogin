import { useState } from "react";
import { Link, useNavigate } from "react-router";
import api from "../../api.js";
import "./entrar-usuario.scss"; 

export default function EntrarAdm() {

    const [nome_usuario, setNome_usuario] = useState("");
    const [senha, setSenha] = useState("");
    const navigate = useNavigate();

    async function EntrarAdm() {
        try{
            const response = await api.put("/entrar/adm", {
                nome_usuario,
                senha
            })
            alert("Login realizado com sucesso");
            setNome_usuario("")
            setSenha("")
            navigate("/adm")
        }
        catch(e){
            alert("Erro ao tentar entrar")
        }
    }

    return (
        <div className="container-entrar">
            <div className="form-card">
                <Link to={"/registrar/usuario"}>Registrar-se</Link>
                <h1>Entrar ADM</h1>
                <input
                    type="text"
                    placeholder="Digite seu Nome"
                    value={nome_usuario}
                    onChange={(e) => setNome_usuario(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Digite sua Senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                />
                <button onClick={EntrarAdm}>Entrar</button>
            </div>
        </div>
    )
}