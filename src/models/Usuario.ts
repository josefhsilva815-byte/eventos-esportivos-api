import type { PerfilUsuario } from "../enums/PerfilUsuario.js";
import { randomUUID } from "node:crypto";

export default class Usuario {
    id: string;
    email: string;
    senha: string;
    perfil: PerfilUsuario;

    constructor(email: string, senha: string, perfil: PerfilUsuario) {
        this.id = randomUUID();
        this.email = email;
        this.senha = senha;
        this.perfil = perfil;
    }
}