import { randomUUID } from "node:crypto";

export default class KitAtleta {
    id: string;
    retirado: boolean;

    constructor(retirado: boolean) {
        this.id = randomUUID();
        this.retirado = retirado;
    }

    registrarRetirada(): void { }
}