import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { initFileUpload, getPresignedPartUrl, completeFileUpload, updateFile, deleteFile } from "../controllers/files.controller";

export const fileRoutes = Router();

fileRoutes.post("/init", requireAuth, initFileUpload);
fileRoutes.get("/part", requireAuth, getPresignedPartUrl);
fileRoutes.post("/complete", requireAuth, completeFileUpload);
fileRoutes.patch("/:id", requireAuth, updateFile);
fileRoutes.delete("/:id", requireAuth, deleteFile);
