import { EntrarUsuario, RegistrarUsuario, VerificarUsuarioExiste } from "../Repository/UsuarioRepository.js";
import { Router } from "express";

const endpoint = Router();

endpoint.post("/registrar/usuario", async (req, resp) => {
    try {
        let novoUsuario = req.body;

        const existe = await VerificarUsuarioExiste(novoUsuario.email, novoUsuario.nome_usuario);

        if (existe.length > 0) {
            return resp.status(400).send({ 
                error: "Usuário já cadastrado (email ou nome já existem)." 
            });
        }

        let id = await RegistrarUsuario(novoUsuario);

        resp.send({ NovoID: id });

    } catch (err) {
        console.log(err);
        resp.status(500).send({ error: "Erro no servidor." });
    }
});

endpoint.post("/entrar/usuario", async (req, resp) => {
    try {
        let nome_usuario = req.body.nome_usuario;
        let senha = req.body.senha;
        let registros = await EntrarUsuario(nome_usuario, senha)
        if (registros.length === 0) {
            return resp.status(401).send({ erro: "Usuário ou senha incorretos." });
        }
        resp.send({ mensagem: "Login bem-sucedido", usuario: registros[0] });
    }
    catch (error) {
        console.error(error);
        resp.status(500).send({ erro: "Erro no servidor." });
    }
})

export default endpoint;