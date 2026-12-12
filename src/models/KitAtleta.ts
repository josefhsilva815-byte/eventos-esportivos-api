import type { IRetiradaKit } from "../interfaces/IRetiradaKit.js";
import { randomUUID } from "node:crypto";

export default class KitAtleta implements IRetiradaKit {
    id: string;
    retirado: boolean;

    constructor(retirado: boolean) {
        this.id = randomUUID();
        this.retirado = retirado;
    }

    registrarRetirada(): void { }
}