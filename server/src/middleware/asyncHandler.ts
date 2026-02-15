import { Request, Response, NextFunction } from "express";

// wrapper to catch async errors in route handlers so we don't need
// try/catch blocks in every controller method
export const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<void>) =>
  (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
