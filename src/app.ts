import express from "express";
import session from "express-session";

const app = express();
app.use(express.json());
app.use(session({
    name: "eventos.sid",
    secret: "exemplo",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 60 * 60 * 1000
    }
}))

export default app;