import Repository from "../repository/Repository.js";
import type Atleta from "../models/Atleta.js";

export default class GerenciadorAtletas {
    #atletas: Atleta[];
    private readonly repository: Repository<Atleta>;

    constructor(filepath: string) {
        this.repository = new Repository<Atleta>(filepath);
        this.#atletas = this.repository.readFile();
    }

    listar(): Atleta[] {
        return this.#atletas.map(a => a);
    }

    criar(atleta: Atleta): void {
        this.#atletas.push(atleta);
        this.repository.saveFile(this.#atletas)
    }

    atualizar(
        id: string,
        usuarioId: string,
        cpf: string,
        nome: string
    ): void {
        const atleta = this.#atletas.find(a => a.id === id);

        if (!atleta) throw new Error("Atleta não encontrado");

        atleta.nome = nome ?? atleta.nome;
        atleta.cpf = cpf ?? atleta.cpf;
        atleta.usuarioId = usuarioId ?? atleta.usuarioId;

        this.repository.saveFile(this.#atletas);
    }

    deletar(id: string) {
        const atleta = this.#atletas.findIndex(a => a.id === id);

        if (!atleta) throw new Error("Atleta não encontrado");

        this.#atletas.splice(atleta, 1);

        this.repository.saveFile(this.#atletas);
    }
}