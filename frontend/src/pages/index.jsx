import { Link } from "react-router";
import "./paginicial.scss";

export default function PagInicial() {
    const nome = localStorage.getItem("NOME")
    return (
        <div className="pagina-inicial-container">
            <div className="card-inicial">
                <h1>Olá, {nome} 👋</h1>

                <Link to={"/entrar/usuario"}>
                    <button className="btn-sair">Sair</button>
                </Link>
            </div>
        </div>
    );
}
