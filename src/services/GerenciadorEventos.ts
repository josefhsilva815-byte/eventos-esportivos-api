import Repository from "../repository/Repository.js";
import type Evento from "../models/Evento.js";

export default class GerenciadorEventos {
    #eventos: Evento[];
    private readonly repository: Repository<Evento>;

    constructor(filepath: string) {
        this.repository = new Repository<Evento>(filepath);
        this.#eventos = this.repository.readFile();
    }

    listar(): Evento[] {
        return this.#eventos.map(e => e);
    }

    criar(evento: Evento): void {
        this.#eventos.push(evento);
        this.repository.saveFile(this.#eventos);
    }

    atualizar(
        id: string,
        nome: string,
        data: Date
    ): void {
        const evento = this.#eventos.find(e => e.id === id);

        if (!evento) throw new Error("Evento não encontrado");

        evento.nome = nome ?? evento.nome;
        evento.dataHora = data ?? evento.dataHora;

        this.repository.saveFile(this.#eventos);
    }

    deletar(id: string) {
        const evento = this.#eventos.findIndex(e => e.id === id);

        if (evento === -1) throw new Error("Evento não encontrado");

        this.#eventos.splice(evento, 1);

        this.repository.saveFile(this.#eventos);
    }
}