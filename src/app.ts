import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import { errorHandler } from "./middleware/errorHandler";
import { authRoutes } from "./routes/auth.routes";
import { fileRoutes } from "./routes/files.routes";
import { folderRoutes } from "./routes/folders.routes";
import { shareRoutes } from "./routes/shares.routes";
import { searchRoutes } from "./routes/search.routes";
import { env } from "./config/env";
import { rateLimiter } from "./middleware/rateLimiter";

const app = express();

// 🔹 Middleware
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(cookieParser());
app.use(rateLimiter);  // Limit requests

// 🔹 Routes
app.use("/api/auth", authRoutes);
app.use("/api/files", fileRoutes);
app.use("/api/folders", folderRoutes);
app.use("/api/shares", shareRoutes);
app.use("/api/search", searchRoutes);

// 🔹 Error handler
app.use(errorHandler);

export default app;
