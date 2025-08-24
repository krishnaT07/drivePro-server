import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { createShare, getShares, deleteShare, createLinkShare, resolveLink } from "../controllers/shares.controller";

export const shareRoutes = Router();

// Direct shares
shareRoutes.post("/", requireAuth, createShare);
shareRoutes.get("/:type/:id", requireAuth, getShares);
shareRoutes.delete("/:id", requireAuth, deleteShare);

// Public link shares
shareRoutes.post("/link", requireAuth, createLinkShare);
shareRoutes.post("/link/:token", resolveLink);
