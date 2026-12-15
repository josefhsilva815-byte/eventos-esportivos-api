import "express-session";

declare module "express-session" {
    interface SessionData {
        usuarioId?:{
            id: nome
        }
    }
}