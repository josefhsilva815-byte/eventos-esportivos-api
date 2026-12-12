import type { IInscricao } from "../interfaces/IInscricao.js";
import type { StatusInscricao } from "../enums/StatusInscricao.js";
import { randomUUID } from "node:crypto";

export default class Inscricao implements IInscricao {
    id: string;
    status: StatusInscricao;

    constructor(status: StatusInscricao) {
        this.id = randomUUID();
        this.status = status;
    }

    confirmar(): void { }
    cancelar(): void { }
}