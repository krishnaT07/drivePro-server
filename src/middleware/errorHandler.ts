import { ErrorRequestHandler } from "express";
import { ZodError } from "zod";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err);

  if (err instanceof ZodError) {
    return res.status(400).json({
      error: "ValidationError",
      details: err.errors.map(e => ({ path: e.path.join("."), message: e.message }))
    });
  }

  const status = (err as any)?.statusCode ?? 500;
  res.status(status).json({ error: (err as Error).message || "Internal Server Error" });
};
