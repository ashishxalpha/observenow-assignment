import { Request, Response, NextFunction } from "express";

// centralized error handler — catches anything thrown or passed to next()
export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error("Unhandled error:", err.message);
  res.status(500).json({ error: "Internal server error" });
}
