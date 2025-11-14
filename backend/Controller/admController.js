import { Router } from "express";
import { EntrarAdm, ListarUsuarios, RegistrarAdm } from "../Repository/admRepository.js";

const endpoint = Router();

endpoint.post("/registrar/adm", async (req,resp) => {
    let usuario = req.body.nome_usuario;
    let senha = req.body.senha;
    const senhaMestre = "admin";
    if(senha == senhaMestre){
        const registros = await RegistrarAdm(usuario, senhaMestre);
        resp.send({mensagem: "Adm criado com sucesso"})
    } else{
        resp.status(403).send({error: "A senha Mestre não confere."});
    }
})

endpoint.put("/entrar/adm", async (req,resp) => {
    let usuario = req.body.nome_usuario;
    let senha = req.body.senha;

    let registros = await EntrarAdm(usuario, senha);
    resp.send({mensagem: "Login realizado com sucesso!"})
})

endpoint.get("/usuarios", async (req,resp) => {
    try{
        const lista = await ListarUsuarios();
        resp.send({
            total: lista.length,
            usuarios: lista
        });
    } catch(error){
        console.error(error)
        resp.status(500).send({erro: "Erro ao lista usuários."})
    }
})


export default endpoint