import { randomUUID } from "node:crypto";
import type Modalidade from "./Modalidade.js";

export default class Evento {
    constructor(
        public id: string,
        public nome: string,
        public dataHora: Date,
        public localLargada: string,
        public dataRetiradaKit: Date,
        public localRetiradaKit: string,
        public modalidades: Modalidade[] = []
    ) {
        this.id = randomUUID();
    }
}