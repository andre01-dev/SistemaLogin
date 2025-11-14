import conection from "./conection.js"

export async function RegistrarUsuario(novoUsuario) {
    const comando = `
        insert into tb_usuario (nome_usuario, email, senha)
        values
        (?, ?, MD5(?))
    `
    const [registros] = await conection.query(comando, [
        novoUsuario.nome_usuario,
        novoUsuario.email,
        novoUsuario.senha
    ]);
    return registros.insertId;
}

export async function VerificarUsuarioExiste(email, nome_usuario) {
    const comando = `
        SELECT id_usuario
        FROM tb_usuario
        WHERE email = ? OR nome_usuario = ?
    `;

    const [linhas] = await conection.query(comando, [email, nome_usuario]);
    return linhas;
}


export async function EntrarUsuario(nome_usuario, senha) {
    const comando = `
        select nome_usuario
        from tb_usuario
        where nome_usuario = ? and senha = MD5(?)
    `
    const [registros] = await conection.query(comando, [nome_usuario, senha]) 
    return registros;
}