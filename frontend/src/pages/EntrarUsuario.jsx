import { useState } from "react";
import { Link, useNavigate } from "react-router";
import api from "../../api.js";
import "./entrar-usuario.scss"; 

export default function EntrarUsuario() {
    const [nome_usuario, setNome_usuario] = useState("");
    const [senha, setSenha] = useState("");
    const navigate = useNavigate();

    async function Entrar() {
        try {
            const response = await api.post("/entrar/usuario", { nome_usuario, senha });
            alert("Entrou com sucesso");
            localStorage.setItem("NOME", nome_usuario)
            navigate("/");
        } catch (error) {
            if (error.response && error.response.status === 401) {
                alert("Usuário ou senha incorretos");
            } else {
                alert("Erro ao entrar");
            }
        }
    }

    return (
        <div className="container-entrar">
            <div className="form-card">
                <Link to={"/registrar/usuario"}>Registrar-se</Link>
                <h1>Entrar</h1>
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
                <button onClick={Entrar}>Entrar</button>
            </div>
        </div>
    );
}
