import conection from "./conection.js";

export async function RegistrarAdm(usuario, senhaMestre) {
    const comando = `
        insert into tb_adm (usuario, senha)
        values
        (?, ?)
    `
    const [registros] = await conection.query(comando, [usuario, senhaMestre]);
    return registros;
}

export async function EntrarAdm(usuario, senha) {
    const comando = `
        select usuario
        from tb_adm
        where usuario = ? and senha = "admin"
    `
    const [registros] = await conection.query(comando, [usuario, senha]);
    return registros;
}

export async function ListarUsuarios() {
    const comando = `
        SELECT id_usuario, nome_usuario, email
        FROM tb_usuario
    `;

    const [registros] = await conection.query(comando);
    return registros;
}
