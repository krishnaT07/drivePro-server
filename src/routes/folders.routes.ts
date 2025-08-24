import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { createFolder, getFolder, updateFolder, deleteFolder } from "../controllers/folders.controller";

export const folderRoutes = Router();

folderRoutes.post("/", requireAuth, createFolder);
folderRoutes.get("/:id", requireAuth, getFolder);
folderRoutes.patch("/:id", requireAuth, updateFolder);
folderRoutes.delete("/:id", requireAuth, deleteFolder);

