import UsuarioController from "./Controller/UsuarioController.js"
import admController from "./Controller/admController.js"

export default function adicionarRotas(api){
    api.use(UsuarioController);
    api.use(admController);
}