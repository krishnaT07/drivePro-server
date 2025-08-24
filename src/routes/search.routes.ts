import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { searchResources, getRecent, toggleStar, getStarred, getTrash, restoreResource, purgeResource } from "../controllers/search.controller";

export const searchRoutes = Router();

// Search
searchRoutes.get("/", requireAuth, searchResources);

// Recent
searchRoutes.get("/recent", requireAuth, getRecent);

// Starred
searchRoutes.post("/star", requireAuth, toggleStar);
searchRoutes.get("/starred", requireAuth, getStarred);

// Trash
searchRoutes.get("/trash", requireAuth, getTrash);
searchRoutes.post("/trash/restore/:type/:id", requireAuth, restoreResource);
searchRoutes.delete("/trash/:type/:id", requireAuth, purgeResource);
