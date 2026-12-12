import { randomUUID } from "node:crypto";

export default class Evento {
    id: string;
    nome: string;
    dataHora: Date;

    constructor(nome: string, data: Date) {
        this.id = randomUUID();
        this.nome = nome;
        this.dataHora = data;
    }
}