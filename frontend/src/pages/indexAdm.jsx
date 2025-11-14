import { useEffect, useState } from "react";
import "./indexAdm.scss";
import api from "../../api";
import { useNavigate } from "react-router";

export default function IndexAdm() {

    const [usuarios, setUsuarios] = useState([]);
    const [total, setTotal] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        async function carregar() {
            const resp = await api.get("/usuarios");
            setUsuarios(resp.data.usuarios);
            setTotal(resp.data.total);
        }
        carregar();
    }, []);


    async function SairAdm() {
        navigate("/registrar/adm")
    }


    return (
        <div className="adm-container">
            <div className="adm-header">
                <h1>Painel do Administrador</h1>
                <button onClick={SairAdm} className="logout">Sair</button>
            </div>

            <h2 className="titulo-lista">Usuários cadastrados:</h2>
            <h1 className="totalUsuarios">{total}</h1>

            <div className="lista-usuarios">
                {usuarios.map((item) => (
                    <div className="usuario-card" key={item.id}>
                        <p className="user-name">{item.nome_usuario}</p>
                        <p className="user-email">{item.email}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
