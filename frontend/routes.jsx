import { BrowserRouter, Routes, Route } from "react-router";
import  EntrarAdm from "./src/pages/EntrarADM.jsx";
import  EntrarUsuario  from "./src/pages/EntrarUsuario.jsx";
import IndexAdm from "./src/pages/indexAdm";
import RegistrarUsuario from "./src/pages/RegistrarUsuario.jsx";
import PagInicial from "./src/pages/index.jsx";
import RegistrarAdm from "./src/pages/registrarADM.jsx";

export default function Navegacao (){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<PagInicial />}/>
                <Route path="/registrar/usuario" element={<RegistrarUsuario />}/>
                <Route path="/entrar/adm" element={<EntrarAdm />}/>
                <Route path="/entrar/usuario" element={<EntrarUsuario />}/>
                <Route path="/adm" element={<IndexAdm />}/>
                <Route path="/registrar/adm" element={<RegistrarAdm />}/>
            </Routes>
        </BrowserRouter>
    );

}