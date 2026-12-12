import { randomUUID } from "node:crypto";

export default class Atleta {
    id: string;
    usuarioId: string;
    cpf: string;
    nome: string;

    constructor(usuarioId: string, cpf: string, nome: string) {
        this.id = randomUUID();
        this.usuarioId = usuarioId;
        this.cpf = cpf;
        this.nome = nome;
    }
}