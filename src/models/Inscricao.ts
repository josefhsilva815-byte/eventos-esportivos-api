import type { StatusInscricao } from "../enums/StatusInscricao.js";
import { randomUUID } from "node:crypto";

export default class Inscricao {
    id: string;
    status: StatusInscricao;

    constructor(status: StatusInscricao) {
        this.id = randomUUID();
        this.status = status;
    }

    confirmar(): void { }
    cancelar(): void { }
}