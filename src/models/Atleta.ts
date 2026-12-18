import { randomUUID } from "node:crypto";
import type { TamanhoCamiseta } from "../enums/TamanhoCamiseta.js";

export default class Atleta {
    id: string;
    usuarioId: string;
    cpf: string;
    nome: string;
    telefone: string
    endereco: string;
    dataNascimento: string;
    camiseta: TamanhoCamiseta;

    constructor(
        usuarioId: string,
        cpf: string,
        nome: string,
        telefone: string,
        endereco: string,
        dataNascimento: string,
        camiseta: TamanhoCamiseta
    ) {
        this.id = randomUUID();
        this.usuarioId = usuarioId;
        this.cpf = cpf;
        this.nome = nome;
        this.telefone = telefone
        this.endereco = endereco
        this.dataNascimento = dataNascimento
        this.camiseta = camiseta
    }
}