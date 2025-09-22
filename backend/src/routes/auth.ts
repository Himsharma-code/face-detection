import { Hono } from "hono";
import { login, register } from "../controllers/auth";

const authRoutes = new Hono();

authRoutes.post("/login", login);
authRoutes.post("/register", register);

export default authRoutes;
