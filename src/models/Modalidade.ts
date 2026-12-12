import type { TipoModalidade } from "../enums/TipoModalidade.js";
import { randomUUID } from "node:crypto";

export default class Modalidade {
    id: string;
    tipo: TipoModalidade;
    valorInscricao: number;

    constructor(tipo: TipoModalidade, valorInscricao: number) {
        this.id = randomUUID();
        this.tipo = tipo;
        this.valorInscricao = valorInscricao;
    }
}