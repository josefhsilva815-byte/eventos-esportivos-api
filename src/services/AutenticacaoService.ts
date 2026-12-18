import Atleta from "../models/Atleta.js";
import type Usuario from "../models/Usuario.js";
import Repository from "../repository/Repository.js";
import GerenciadorAtletas from "./GerenciadorAtletas.js";

export default class AutenticacaoService {
    #usuarios: Usuario[];
    private readonly repository: Repository<Usuario>;

    constructor(
        /* email: string,
        senha: string,
        perfil: PerfilUsuario */
        filepath: string
    ) {
        this.repository = new Repository<Usuario>(filepath);
        this.#usuarios = this.repository.readFile();
    }

    listar(): Usuario[] {
        return this.#usuarios.map(u => u);
    }

    buscarId(id: string): Usuario | undefined {
        return this.#usuarios.find(u => u.id === id)
    }

    criar(usuario: Usuario): void {
        this.#usuarios.push(usuario);

        if (usuario.perfil === "ATLETA") {
            const atleta = new Atleta(usuario.id, usuario.cpf, usuario.nome);
            new GerenciadorAtletas("atletas.json").criar(atleta);
        }

        this.repository.saveFile(this.#usuarios);
    }

    atualizar() {}
}