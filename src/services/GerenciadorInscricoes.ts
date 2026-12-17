import Repository from "../repository/Repository.js";
import Inscricao from "../models/Inscricao.js";


export default class GerenciadorInscricoes {
    #incricoes: Inscricao[];
    private readonly repository: Repository<Inscricao>;

    constructor(filepath: string) {
        this.repository = new Repository<Inscricao>(filepath);
        this.#incricoes = this.repository.readFile().map(i => new Inscricao(i.id, i.status));
    }
}