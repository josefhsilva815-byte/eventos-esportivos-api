import type { IInscricao } from "../interfaces/IInscricao.js";
import { StatusInscricao } from "../enums/StatusInscricao.js";
import { randomUUID } from "node:crypto";

export default class Inscricao implements IInscricao {
    id: string;
    status: StatusInscricao;

    constructor(id?: string) {
        this.id = id ?? randomUUID();
        this.status = StatusInscricao.PENDENTE;
    }

    confirmar(): void {
        if (this.status === StatusInscricao.CANCELADA) {
            throw new Error("Incrição já foi CANCELADA")
        }
        if (this.status === StatusInscricao.CONFIRMADA) {
            throw new Error("Incrição já foi CONFIRMADA")
        }

        this.status = StatusInscricao.CONFIRMADA
    }
    cancelar(): void {
        if (this.status === StatusInscricao.CANCELADA) {
            throw new Error("Incrição já foi CANCELADA")
        }
        if (this.status === StatusInscricao.CONFIRMADA) {
            throw new Error("Incrição já foi CONFIRMADA")
        }

        this.status = StatusInscricao.CONFIRMADA
    }
}