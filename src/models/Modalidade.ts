import type { TipoModalidade } from "../enums/TipoModalidade.js";
import { randomUUID } from "node:crypto";

export default class Modalidade {
    id: string;
    eventoId: string;
    tipo: TipoModalidade;
    valorInscricao: number;

    constructor(eventoId: string, tipo: TipoModalidade, valorInscricao: number) {
        this.id = randomUUID();
        this.eventoId = eventoId
        this.tipo = tipo;
        this.valorInscricao = valorInscricao;
    }
}