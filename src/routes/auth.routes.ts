import { Router } from "express";
import { register, login, me, refresh, logout } from "../controllers/auth.controller";
import { requireAuth } from "../middleware/auth";

export const authRoutes = Router();

authRoutes.post("/register", register);
authRoutes.post("/login", login);
authRoutes.get("/me", requireAuth, me);
authRoutes.post("/refresh", refresh);
authRoutes.post("/logout", logout);
