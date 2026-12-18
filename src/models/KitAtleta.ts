import type { IRetiradaKit } from "../interfaces/IRetiradaKit.js";
import { randomUUID } from "node:crypto";

export default class KitAtleta implements IRetiradaKit {
    id: string;
    inscricaoId: string;
    retirado: boolean;

    constructor(inscricaoId: string) {
        this.id = randomUUID();
        this.inscricaoId = inscricaoId;
        this.retirado = false;
    }

    registrarRetirada(): void {
        if (this.retirado) throw new Error("O kit já foi retirado");
        this.retirado = true;
    }
}