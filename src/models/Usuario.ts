import type { PerfilUsuario } from "../enums/PerfilUsuario.js";
import { randomUUID } from "node:crypto";

export default class Usuario {
    id: string;
    nome: string;
    cpf: string;
    email: string;
    senha: string;
    perfil: PerfilUsuario;

    constructor(nome: string, cpf: string, email: string, senha: string, perfil: PerfilUsuario) {
        this.id = randomUUID();
        this.nome = nome;
        this.cpf = cpf;
        this.email = email;
        this.senha = senha;
        this.perfil = perfil;
    }
}