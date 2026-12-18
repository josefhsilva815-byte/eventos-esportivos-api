import Repository from "../repository/Repository.js";
import Inscricao from "../models/Inscricao.js";
import type { StatusInscricao } from "../enums/StatusInscricao.js";


export default class GerenciadorInscricoes {
    #incricoes: Inscricao[];
    private readonly repository: Repository<Inscricao>;

    constructor(filepath: string) {
        this.repository = new Repository<Inscricao>(filepath);
        this.#incricoes = this.repository.readFile().map(i => new Inscricao(i));
    }

    listar(): { id: string, status: StatusInscricao }[] {
        return this.#incricoes.map(i => ({ ...i }));
    }

    buscarId(id: string): Inscricao | undefined {
        return this.#incricoes.find(i => i.id === id);
    }

    criar(inscricao: Inscricao): void {
        this.#incricoes.push(inscricao);
        this.repository.saveFile(this.#incricoes);
    }

    deletar(id: string): void {
        const inscricao = this.#incricoes.findIndex(i => i.id === id);
        if (!inscricao) throw new Error("Inscrição não encontrada");
        this.#incricoes.splice(inscricao, 1);
        this.repository.saveFile(this.#incricoes);
    }
}