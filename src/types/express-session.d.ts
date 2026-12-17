import "express-session";
import type { PerfilUsuario } from "../enums/PerfilUsuario.ts";

declare module "express-session" {
    interface SessionData {
        userId?: string;
        perfil?: PerfilUsuario;
    }
}